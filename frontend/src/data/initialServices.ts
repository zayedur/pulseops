import type { Service } from '../types/service';

export const initialServices: Service[] = [
  {
    id: 'api-gateway',
    name: 'API Gateway',
    status: 'healthy',
    latency: 42
  },
  {
    id: 'payment-service',
    name: 'Payment Service',
    status: 'degraded',
    latency: 320
  },
  {
    id: 'event-processor',
    name: 'Event Processor',
    status: 'healthy',
    latency: 18
  },
  {
    id: 'notification-service',
    name: 'Notification Service',
    status: 'offline',
    latency: null
  },
  {
    id: 'database-service',
    name: 'Database Service',
    status: 'healthy',
    latency: 56
  }
];