export type SensorStatus = "normal" | "warning" | "critical";
export type EventSeverity = "critical" | "warning" | "info";

export interface WaveformPoint {
  time: string;
  x: number;
  y: number;
  z: number;
}

export interface HealthPoint {
  time: string;
  temperature: number;
  battery: number;
}

export interface SensorEvent {
  id: number;
  timestamp: string;
  severity: EventSeverity;
  message: string;
}
