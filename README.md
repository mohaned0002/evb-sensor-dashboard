# EVB Sensor Monitoring Dashboard

A real-time vibration sensor monitoring dashboard prototype. Built to visualize 3-axis accelerometer data, machine health metrics, and event-driven alerts — inspired by industrial IoT monitoring platforms.

## Live Demo

🔗 [View Live Dashboard](https://evb-sensor-dashboard.vercel.app)

## What It Shows

- **4 Metric Cards** — Vibration RMS, Temperature, Battery, Impact Events with color-coded status
- **3-Axis Vibration Waveform** — Live X (lateral), Y (longitudinal), Z (vertical) accelerometer data
- **Health Trend Chart** — Temperature and battery history
- **Event Feed** — Abnormal vibration, impact events, machine state changes with timestamps
- **Live/Pause Toggle** — Start and stop the data stream

## Tech Stack

- React 18 + TypeScript
- Tailwind CSS
- Recharts
- Vite

## Project Structure

```text
src/
  App.tsx              Main dashboard UI and live state updates
  data/sensorData.ts   Mock sensor data generators
  types/sensor.ts      Shared TypeScript data types
  index.css            Tailwind setup and global styles
```

## Live Data

This is a standalone live demo. The browser generates new simulated sensor readings every 2 seconds, so the charts, metrics, and event feed keep moving without a backend.

## Run Locally

```bash
npm install
npm run dev
```

## Deploy

```bash
npx vercel
```

## Author

Mohaned Ahmed — University of Louisville  
[GitHub](https://github.com/mohaned0002) · [Email](mailto:mohamedmohaned633@gmail.com)
