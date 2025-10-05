'use client';

import { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import type { YieldOpportunity } from '@/lib/types';

interface YieldTableProps {
  opportunities: YieldOpportunity[];
}

export function YieldTable({ opportunities }: YieldTableProps) {
  const [sortBy, setSortBy] = useState<'apy' | 'netAPY' | 'tvl'>('netAPY');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const sortedOpportunities = [...opportunities].sort((a, b) => {
    const multiplier = sortOrder === 'asc' ? 1 : -1;
    return (a[sortBy] - b[sortBy]) * multiplier;
  });

  const toggleSort = (column: 'apy' | 'netAPY' | 'tvl') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-surface border-b border-gray-700">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium text-fg-secondary uppercase tracking-wider">
                Protocol
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-fg-secondary uppercase tracking-wider">
                Asset
              </th>
              <th 
                className="px-6 py-4 text-left text-xs font-medium text-fg-secondary uppercase tracking-wider cursor-pointer hover:text-fg"
                onClick={() => toggleSort('apy')}
              >
                <div className="flex items-center gap-1">
                  APY
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </th>
              <th 
                className="px-6 py-4 text-left text-xs font-medium text-fg-secondary uppercase tracking-wider cursor-pointer hover:text-fg"
                onClick={() => toggleSort('netAPY')}
              >
                <div className="flex items-center gap-1">
                  Net APY
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </th>
              <th 
                className="px-6 py-4 text-left text-xs font-medium text-fg-secondary uppercase tracking-wider cursor-pointer hover:text-fg"
                onClick={() => toggleSort('tvl')}
              >
                <div className="flex items-center gap-1">
                  TVL
                  <ArrowUpDown className="h-3 w-3" />
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-fg-secondary uppercase tracking-wider">
                Risk
              </th>
              <th className="px-6 py-4 text-left text-xs font-medium text-fg-secondary uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {sortedOpportunities.map((opportunity, index) => (
              <tr key={index} className="hover:bg-surface transition-colors duration-150">
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="font-medium">{opportunity.protocol}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-fg-secondary">{opportunity.asset}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="font-mono text-success">{opportunity.apy.toFixed(2)}%</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="font-mono font-bold text-primary">{opportunity.netAPY.toFixed(2)}%</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="font-mono">${opportunity.tvl.toLocaleString()}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    opportunity.risk === 'low' ? 'bg-success bg-opacity-20 text-success' :
                    opportunity.risk === 'medium' ? 'bg-accent bg-opacity-20 text-accent' :
                    'bg-error bg-opacity-20 text-error'
                  }`}>
                    {opportunity.risk}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="text-primary hover:text-opacity-80 text-sm font-medium">
                    Deploy
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
