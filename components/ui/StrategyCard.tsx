import { type ReactNode } from 'react';

interface StrategyCardProps {
  title: string;
  description: string;
  status: 'active' | 'paused' | 'draft';
  apy?: number;
  tvl?: number;
  icon?: ReactNode;
  onManage?: () => void;
}

export function StrategyCard({ 
  title, 
  description, 
  status, 
  apy, 
  tvl, 
  icon,
  onManage 
}: StrategyCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'active':
        return 'bg-success';
      case 'paused':
        return 'bg-accent';
      case 'draft':
        return 'bg-gray-600';
    }
  };

  return (
    <div className="strategy-card">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {icon && <div className="text-primary">{icon}</div>}
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="text-sm text-fg-secondary mt-1">{description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`${getStatusColor()} text-white text-xs px-2 py-1 rounded-full`}>
            {status}
          </span>
        </div>
      </div>
      
      {(apy !== undefined || tvl !== undefined) && (
        <div className="grid grid-cols-2 gap-4 mb-4">
          {apy !== undefined && (
            <div>
              <span className="text-xs text-fg-secondary">APY</span>
              <p className="text-lg font-bold text-success">{apy.toFixed(2)}%</p>
            </div>
          )}
          {tvl !== undefined && (
            <div>
              <span className="text-xs text-fg-secondary">TVL</span>
              <p className="text-lg font-bold">${tvl.toLocaleString()}</p>
            </div>
          )}
        </div>
      )}
      
      {onManage && (
        <button onClick={onManage} className="btn-secondary w-full">
          Manage Strategy
        </button>
      )}
    </div>
  );
}
