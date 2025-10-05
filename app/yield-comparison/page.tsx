import { Header } from '@/components/layout/Header';
import { YieldTable } from '@/components/ui/YieldTable';
import { MetricCard } from '@/components/ui/MetricCard';
import { TrendingUp, DollarSign, Zap } from 'lucide-react';
import type { YieldOpportunity } from '@/lib/types';

// Mock data - in production, this would come from real-time API
const mockOpportunities: YieldOpportunity[] = [
  {
    protocol: 'Aave X Layer',
    asset: 'USDC',
    apy: 8.5,
    netAPY: 8.48,
    estimatedGasCost: 0.002,
    tvl: 1250000,
    risk: 'low',
  },
  {
    protocol: 'Compound X Layer',
    asset: 'USDC',
    apy: 7.8,
    netAPY: 7.78,
    estimatedGasCost: 0.002,
    tvl: 980000,
    risk: 'low',
  },
  {
    protocol: 'Aerodrome',
    asset: 'USDC/USDT',
    apy: 22.4,
    netAPY: 22.35,
    estimatedGasCost: 0.005,
    tvl: 2100000,
    risk: 'medium',
  },
  {
    protocol: 'Aerodrome',
    asset: 'OKB/USDC',
    apy: 35.2,
    netAPY: 35.12,
    estimatedGasCost: 0.008,
    tvl: 850000,
    risk: 'high',
  },
  {
    protocol: 'Aave X Layer',
    asset: 'USDT',
    apy: 8.2,
    netAPY: 8.18,
    estimatedGasCost: 0.002,
    tvl: 1100000,
    risk: 'low',
  },
];

export default function YieldComparisonPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-gradient">Yield Comparison</span>
          </h1>
          <p className="text-lg text-fg-secondary">
            Real-time yield opportunities across all X Layer protocols, adjusted for gas costs
          </p>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <MetricCard
            label="Highest Net APY"
            value="35.12%"
            icon={<TrendingUp className="h-5 w-5" />}
            variant="APY"
          />
          <MetricCard
            label="Total Opportunities"
            value={mockOpportunities.length}
            icon={<DollarSign className="h-5 w-5" />}
            variant="TVL"
          />
          <MetricCard
            label="Avg Gas Cost"
            value="0.004 OKB"
            icon={<Zap className="h-5 w-5" />}
            variant="GasCost"
          />
        </div>

        {/* Filters */}
        <div className="glass-card p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Protocol</label>
              <select className="input-field w-full">
                <option>All Protocols</option>
                <option>Aave X Layer</option>
                <option>Compound X Layer</option>
                <option>Aerodrome</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Asset</label>
              <select className="input-field w-full">
                <option>All Assets</option>
                <option>USDC</option>
                <option>USDT</option>
                <option>OKB</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Risk Level</label>
              <select className="input-field w-full">
                <option>All Risks</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Min APY</label>
              <input 
                type="number" 
                placeholder="0.0" 
                className="input-field w-full"
              />
            </div>
          </div>
        </div>

        {/* Yield Table */}
        <YieldTable opportunities={mockOpportunities} />

        {/* Info Section */}
        <div className="glass-card p-6 mt-8">
          <h3 className="text-lg font-semibold mb-4">Understanding Net APY</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-2 text-primary">Gas Cost Adjustment</h4>
              <p className="text-sm text-fg-secondary">
                Net APY accounts for estimated gas costs on X Layer. Thanks to X Layer's low gas fees, 
                the difference between APY and Net APY is minimal, making frequent rebalancing profitable.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2 text-success">Real-Time Updates</h4>
              <p className="text-sm text-fg-secondary">
                Yield data is updated every 5 minutes from on-chain sources. Gas cost estimates are 
                based on recent X Layer network conditions and transaction complexity.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
