import type {
  Service,
  ServiceStatus
} from '../types/service';

export function simulateServices(
  services: Service[]
): Service[] {
  return services.map(service => {
    const latency = Math.floor(Math.random() * 400);

    const isOffline = Math.random() < 0.1;

    let status: ServiceStatus;

    if (isOffline) {
      status = 'offline';
    } else if (latency > 200) {
      status = 'degraded';
    } else {
      status = 'healthy';
    }

    return {
      ...service,
      latency: isOffline ? null : latency,
      status
    };
  });
}