# PulseOps

PulseOps is a React and TypeScript dashboard that simulates five application services in the browser. Explore how latency spikes and outages affect service health without connecting to a backend or providing API keys.

## Run locally

Use Node.js 24 and npm. From the repository root, run

```sh
cd frontend
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Try the dashboard

1. Click **Pause** to freeze automatic updates. Click **Refresh** to generate one new sample while paused.
2. Select **degraded** to see services responding in more than 200 ms. Offline services have no response time. The totals always cover all five services.
3. Search by service name, then click **Reset** to clear the search and status filter.
4. Choose a refresh interval from 1 to 30 seconds and click **Resume**. The interval, search and filter survive reloads in the same tab.

## How it works

[Initial services](frontend/src/data/initialServices.ts) provide a fixed first view. On each refresh the [simulator](frontend/src/utils/monitoringSimulator.ts) independently gives each service a 10% chance of going offline and assigns online services a latency from 0 to 399 ms. The [monitoring hook](frontend/src/hooks/useMonitoring.ts) manages the timer and clears it when paused or reconfigured.

## Verify changes

Run these commands from `frontend/`. GitHub Actions also runs lint and build on pushes and pull requests.

```sh
npm run lint
npm run build
npm run preview
```

The build produces a static site in `frontend/dist/`. Preview serves that build locally.
