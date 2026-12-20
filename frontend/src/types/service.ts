export type ServiceStatus =
    | 'healthy'
    | 'degraded'
    | 'offline';

export interface Service {
    id: string;
    name: string;
    status: ServiceStatus;
    latency: number | null;
}