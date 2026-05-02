import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  COLORS,
  createSensorEvent,
  generateEvents,
  generateHealthHistory,
  generateWaveform,
  getNextHealthPoint,
  getNextWaveformPoint,
} from "./data/sensorData";
import type { SensorEvent, SensorStatus } from "./types/sensor";

function MetricCard({
  label,
  value,
  unit,
  status,
}: {
  label: string;
  value: string | number;
  unit: string;
  status: SensorStatus;
}) {
  const color = COLORS[status];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: color }} />

      <p className="text-[10px] font-mono text-slate-400 uppercase tracking-[1.5px] mb-2">
        {label}
      </p>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold font-mono text-slate-800">{value}</span>
        <span className="text-xs text-slate-400">{unit}</span>
      </div>

      <div className="flex items-center gap-1.5 mt-2">
        <div
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: color, boxShadow: `0 0 6px ${color}40` }}
        />
        <span className="text-[10px] font-mono capitalize" style={{ color }}>
          {status}
        </span>
      </div>
    </div>
  );
}

function Panel({
  title,
  note,
  children,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
}) {
  return (
    <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="flex justify-between gap-3 items-center px-5 py-3.5 border-b border-slate-100">
        <span className="text-[11px] font-semibold text-slate-400 font-mono uppercase tracking-[2px]">
          {title}
        </span>
        <span className="text-[10px] text-slate-400 font-mono text-right">{note}</span>
      </div>
      {children}
    </section>
  );
}

function EventRow({ event }: { event: SensorEvent }) {
  const dotColor =
    event.severity === "critical"
      ? COLORS.critical
      : event.severity === "warning"
        ? COLORS.warning
        : COLORS.info;

  return (
    <div className="flex items-start gap-3 py-2.5 border-b border-slate-100 last:border-0">
      <div
        className="w-1.5 h-1.5 rounded-full mt-[7px] flex-shrink-0"
        style={{
          background: dotColor,
          boxShadow: event.severity === "critical" ? `0 0 6px ${dotColor}` : "none",
        }}
      />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center gap-3 mb-0.5">
          <span className="text-[11px] font-semibold text-slate-600 font-mono">Pump Motor A</span>
          <span className="text-[10px] text-slate-400 font-mono">{event.timestamp}</span>
        </div>
        <p className="text-[11px] text-slate-500 font-mono">{event.message}</p>
      </div>
    </div>
  );
}

const tooltipStyle = {
  background: "#fff",
  border: "1px solid #e2e8f0",
  borderRadius: 8,
  fontSize: 11,
  fontFamily: "'DM Mono', monospace",
  boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
};

export default function App() {
  const [waveform, setWaveform] = useState(generateWaveform);
  const [healthHistory, setHealthHistory] = useState(generateHealthHistory);
  const [events, setEvents] = useState(generateEvents);
  const [live, setLive] = useState(true);

  useEffect(() => {
    if (!live) return;

    const interval = setInterval(() => {
      setWaveform((prev) => [...prev.slice(1), getNextWaveformPoint(prev[prev.length - 1])]);
      setHealthHistory((prev) => [...prev.slice(1), getNextHealthPoint(prev[prev.length - 1])]);

      if (Math.random() < 0.25) {
        setEvents((prev) => [createSensorEvent(), ...prev.slice(0, 9)]);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [live]);

  const latest = waveform[waveform.length - 1];
  const latestHealth = healthHistory[healthHistory.length - 1];
  const rms = Math.sqrt(latest.x ** 2 + latest.y ** 2 + latest.z ** 2).toFixed(2);
  const impactCount = events.filter((event) => event.severity === "critical").length;

  const vibStatus: SensorStatus = Number(rms) > 5 ? "critical" : Number(rms) > 3.5 ? "warning" : "normal";
  const tempStatus: SensorStatus =
    latestHealth.temperature > 55 ? "critical" : latestHealth.temperature > 48 ? "warning" : "normal";
  const battStatus: SensorStatus =
    latestHealth.battery < 20 ? "critical" : latestHealth.battery < 40 ? "warning" : "normal";
  const impactStatus: SensorStatus = impactCount > 3 ? "critical" : impactCount > 1 ? "warning" : "normal";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 h-14 flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
            <span className="text-emerald-600 font-bold text-sm font-mono">E</span>
          </div>
          <span className="text-sm font-bold text-slate-800">EVB</span>
          <span className="text-sm text-slate-400 hidden sm:inline">Sensor Dashboard</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-slate-400 hidden sm:inline">Pump Motor A - EVB-1001</span>
          <button
            onClick={() => setLive((current) => !current)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono font-bold tracking-wide border transition-colors ${
              live
                ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                : "bg-red-50 border-red-200 text-red-600"
            }`}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                background: live ? COLORS.normal : COLORS.critical,
                animation: live ? "pulse-dot 1.5s infinite" : "none",
              }}
            />
            {live ? "LIVE" : "PAUSED"}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <MetricCard label="Vibration (RMS)" value={rms} unit="mm/s" status={vibStatus} />
          <MetricCard label="Temperature" value={latestHealth.temperature} unit="C" status={tempStatus} />
          <MetricCard label="Battery" value={latestHealth.battery.toFixed(1)} unit="%" status={battStatus} />
          <MetricCard label="Impact Events" value={impactCount} unit="detected" status={impactStatus} />
        </div>

        <div className="grid gap-6 mb-6">
          <Panel title="3-Axis Vibration Waveform" note="60s window - Updated every 2s">
            <div className="p-4">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={waveform}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="time" tick={{ fontSize: 9, fill: "#94a3b8" }} stroke="#e2e8f0" interval="preserveStartEnd" />
                  <YAxis
                    tick={{ fontSize: 9, fill: "#94a3b8" }}
                    stroke="#e2e8f0"
                    domain={[-5, 8]}
                    label={{ value: "mm/s", angle: -90, position: "insideLeft", style: { fontSize: 10, fill: "#94a3b8" } }}
                  />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: "#64748b" }} />
                  <Legend wrapperStyle={{ fontSize: 10, fontFamily: "'DM Mono', monospace", paddingTop: 8 }} />
                  <Line type="monotone" dataKey="x" stroke={COLORS.xAxis} strokeWidth={1.5} dot={false} name="X (lateral)" />
                  <Line type="monotone" dataKey="y" stroke={COLORS.yAxis} strokeWidth={1.5} dot={false} name="Y (longitudinal)" />
                  <Line type="monotone" dataKey="z" stroke={COLORS.zAxis} strokeWidth={1.5} dot={false} name="Z (vertical)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Panel>

          <Panel title="Health Trend" note="Temperature and battery history">
            <div className="p-4">
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={healthHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="time" tick={{ fontSize: 9, fill: "#94a3b8" }} stroke="#e2e8f0" interval="preserveStartEnd" />
                  <YAxis tick={{ fontSize: 9, fill: "#94a3b8" }} stroke="#e2e8f0" />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: "#64748b" }} />
                  <Legend wrapperStyle={{ fontSize: 10, fontFamily: "'DM Mono', monospace", paddingTop: 8 }} />
                  <Area type="monotone" dataKey="temperature" stroke={COLORS.temperature} fill={COLORS.temperature} fillOpacity={0.12} name="Temperature (C)" />
                  <Area type="monotone" dataKey="battery" stroke={COLORS.battery} fill={COLORS.battery} fillOpacity={0.08} name="Battery (%)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Panel>
        </div>

        <Panel title="Event Feed" note="Event-driven - Abnormal events only">
          <div className="px-5 py-2">
            {events.map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
          </div>
        </Panel>

        <footer className="text-center py-4 mt-6 border-t border-slate-200">
          <p className="text-[10px] text-slate-400 font-mono leading-relaxed">
            Simulated sensor data - Built with React, TypeScript, Tailwind CSS and Recharts
          </p>
          <p className="text-[10px] text-slate-400 font-mono">Mohaned Ahmed - 2026</p>
        </footer>
      </main>
    </div>
  );
}
