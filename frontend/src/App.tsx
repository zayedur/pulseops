import ServiceCard from './components/ServiceCard';
import MetricCard from './components/MetricCard';

import {
  useMonitoring,
  refreshOptions
} from './hooks/useMonitoring';

import {
  useSessionStorage
} from './hooks/useSessionStorage';

import type { ServiceStatus } from './types/service';

type ServiceFilter = ServiceStatus | 'all';

export default function App() {
  const {
    services,
    isMonitoring,
    refreshNow,
    toggleMonitoring,
    refreshInterval,
    setRefreshInterval
  } = useMonitoring();

  const [search, setSearch] =
    useSessionStorage<string>(
      'pulseops.search',
      '',
      String
    );

  const [filter, setFilter] =
    useSessionStorage<ServiceFilter>(
      'pulseops.filter',
      'all',
      value => {
        if (
          value === 'healthy' ||
          value === 'degraded' ||
          value === 'offline'
        ) {
          return value;
        }

        return 'all';
      }
    );

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      filter === 'all' || service.status === filter;

    return matchesSearch && matchesStatus;
  });

  const healthyCount = services.filter(
    s => s.status === 'healthy'
  ).length;

  const degradedCount = services.filter(
    s => s.status === 'degraded'
  ).length;

  const offlineCount = services.filter(
    s => s.status === 'offline'
  ).length;

  return (
    <main className="dashboard">

      <header className="app-header">
        <h1>PulseOps</h1>

        <div className="monitoring-controls">

          <span className="environment">
            Simulated data
          </span>

          <span
            className={
              isMonitoring
                ? 'monitoring-live'
                : 'monitoring-paused'
            }
          >
            {isMonitoring ? '● Live' : '● Paused'}
          </span>

          <button onClick={toggleMonitoring}>
            {isMonitoring ? 'Pause' : 'Resume'}
          </button>

          <button onClick={refreshNow}>
            Refresh
          </button>

        </div>
      </header>

      <section className="page-heading">
        <h2>Service overview</h2>
        <p>Monitor application health and performance.</p>
      </section>

      <section className="metric-grid">
        <MetricCard
          label="Total services"
          value={services.length}
        />
        <MetricCard
          label="Healthy"
          value={healthyCount}
          tone="healthy"
        />
        <MetricCard
          label="Degraded"
          value={degradedCount}
          tone="degraded"
        />
        <MetricCard
          label="Offline"
          value={offlineCount}
          tone="offline"
        />
      </section>

      <section className="toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="Search services..."
          aria-label="Search services"
          value={search}
          onChange={event => setSearch(event.target.value)}
        />

        <select
          className="refresh-select"
          aria-label="Refresh interval"
          value={refreshInterval}
          onChange={event =>
            setRefreshInterval(Number(event.target.value))
          }
        >
          {refreshOptions.map(interval => (
            <option key={interval} value={interval}>
              {interval / 1000}s
            </option>
          ))}
        </select>

        <div className="filters">
          {(['all', 'healthy', 'degraded', 'offline'] as const)
            .map(status => (
              <button
                key={status}
                className={filter === status ? 'active' : ''}
                aria-pressed={filter === status}
                onClick={() => setFilter(status)}
              >
                {status}
              </button>
            ))}
        </div>

        <button
          className="reset-button"
          onClick={() => {
            setSearch('');
            setFilter('all');
          }}
        >
          Reset
        </button>
      </section>

      <p className="label result-count">
        Showing {filteredServices.length} of
        {' '}{services.length} services
      </p>

      <section className="service-grid">
        {filteredServices.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
          />
        ))}
      </section>

      {filteredServices.length === 0 && (
        <div className="empty-state">
          No matching services found.
        </div>
      )}
    </main>
  );
}