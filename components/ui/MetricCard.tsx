import { type ReactNode } from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  change?: number;
  icon?: ReactNode;
  variant?: 'APY' | 'TVL' | 'GasCost' | 'default';
}

export function MetricCard({ label, value, change, icon, variant = 'default' }: MetricCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'APY':
        return 'border-success';
      case 'TVL':
        return 'border-primary';
      case 'GasCost':
        return 'border-accent';
      default:
        return 'border-gray-700';
    }
  };

  return (
    <div className={`metric-card ${getVariantStyles()}`}>
      <div className="flex items-start justify-between mb-2">
        <span className="text-sm text-fg-secondary">{label}</span>
        {icon && <div className="text-primary">{icon}</div>}
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold font-mono">{value}</span>
        {change !== undefined && (
          <span className={`text-sm font-medium ${change >= 0 ? 'text-success' : 'text-error'}`}>
            {change >= 0 ? '+' : ''}{change.toFixed(2)}%
          </span>
        )}
      </div>
    </div>
  );
}
