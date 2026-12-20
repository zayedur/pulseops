interface MetricCardProps {
  label: string;
  value: number;
  tone?: 'neutral' | 'healthy' | 'degraded' | 'offline';
}

export default function MetricCard({
  label,
  value,
  tone = 'neutral'
}: MetricCardProps) {
  return (
    <article className="metric-card">
      <span className="metric-label">{label}</span>
      <strong className={`metric-value ${tone}`}>
        {value}
      </strong>
    </article>
  );
}