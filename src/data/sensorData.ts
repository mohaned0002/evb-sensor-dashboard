import type { EventSeverity, HealthPoint, SensorEvent, WaveformPoint } from "../types/sensor";

export const COLORS = {
  normal: "#059669",
  warning: "#d97706",
  critical: "#dc2626",
  info: "#2563eb",
  xAxis: "#dc2626",
  yAxis: "#059669",
  zAxis: "#2563eb",
  temperature: "#d97706",
  battery: "#059669",
};

const EVENT_TEMPLATES: Array<{ severity: EventSeverity; message: string }> = [
  { severity: "critical", message: "Abnormal vibration pattern detected" },
  { severity: "critical", message: "Impact event recorded" },
  { severity: "warning", message: "Vibration threshold exceeded" },
  { severity: "warning", message: "Machine stopped unexpectedly" },
  { severity: "warning", message: "Baseline behavior shift detected" },
  { severity: "info", message: "Machine started" },
  { severity: "info", message: "Sensor connection restored" },
];

function chartTime(date = new Date()) {
  return date.toLocaleTimeString([], { minute: "2-digit", second: "2-digit" });
}

function eventTime(date = new Date()) {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function formatEventMessage(template: { message: string }) {
  if (template.message.includes("Impact")) {
    return `${template.message} - ${(2 + Math.random() * 5).toFixed(1)}g`;
  }

  if (template.message.includes("Abnormal")) {
    return `${template.message} - ${(3 + Math.random() * 3).toFixed(1)} mm/s`;
  }

  return template.message;
}

export function generateWaveform(points = 60): WaveformPoint[] {
  const now = Date.now();

  return Array.from({ length: points }, (_, i) => ({
    time: chartTime(new Date(now - (points - i) * 1000)),
    x: +(Math.sin(i * 0.15) * 2 + (Math.random() - 0.5) * 0.6).toFixed(2),
    y: +(Math.cos(i * 0.12) * 1.5 + (Math.random() - 0.5) * 0.5).toFixed(2),
    z: +(Math.sin(i * 0.08) * 2.8 + (Math.random() - 0.5) * 0.7 + (i % 23 === 0 ? 3.5 : 0)).toFixed(2),
  }));
}

export function getNextWaveformPoint(last: WaveformPoint): WaveformPoint {
  return {
    time: chartTime(),
    x: +(last.x + (Math.random() - 0.5) * 0.5).toFixed(2),
    y: +(last.y + (Math.random() - 0.5) * 0.4).toFixed(2),
    z: +(last.z + (Math.random() - 0.5) * 0.6 + (Math.random() < 0.04 ? 3.5 : 0)).toFixed(2),
  };
}

export function generateHealthHistory(points = 30): HealthPoint[] {
  const now = Date.now();

  return Array.from({ length: points }, (_, i) => ({
    time: chartTime(new Date(now - (points - i) * 2000)),
    temperature: +(42 + Math.sin((Date.now() + i * 2000) / 10000) * 8).toFixed(1),
    battery: Math.max(62, 95 - Math.floor(i * 0.2)),
  }));
}

export function getNextHealthPoint(last: HealthPoint): HealthPoint {
  return {
    time: chartTime(),
    temperature: +(last.temperature + (Math.random() - 0.45) * 1.2).toFixed(1),
    battery: Math.max(62, +(last.battery - Math.random() * 0.08).toFixed(1)),
  };
}

export function generateEvents(count = 8): SensorEvent[] {
  return Array.from({ length: count }, (_, i) => {
    const template = EVENT_TEMPLATES[Math.floor(Math.random() * EVENT_TEMPLATES.length)];

    return {
      id: i,
      timestamp: eventTime(new Date(Date.now() - i * 200000)),
      severity: template.severity,
      message: formatEventMessage(template),
    };
  });
}

export function createSensorEvent(): SensorEvent {
  const template = EVENT_TEMPLATES[Math.floor(Math.random() * EVENT_TEMPLATES.length)];

  return {
    id: Date.now(),
    timestamp: eventTime(),
    severity: template.severity,
    message: formatEventMessage(template),
  };
}
