import type { Service } from '../types/service';

interface ServiceCardProps {
    service: Service;
}

export default function ServiceCard({
    service
}: ServiceCardProps) {
    const isHighLatency = service.latency !== null && service.latency > 200;
    return (
        <article className="service-card">
            <h2>{service.name}</h2>

            <span className={`status ${service.status}`}>
                {service.status}
            </span>

            <p className="label">Response time</p>

            <h3 className={isHighLatency ? 'high-latency' : ''}>
                {service.latency !== null
                ? `${service.latency} ms`
                : 'Unavailable'}
            </h3>
        </article>
    );
}