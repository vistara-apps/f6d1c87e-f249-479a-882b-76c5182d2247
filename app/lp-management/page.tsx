import { Header } from '@/components/layout/Header';
import { MetricCard } from '@/components/ui/MetricCard';
import { StrategyCard } from '@/components/ui/StrategyCard';
import { Zap, TrendingUp, Target } from 'lucide-react';

export default function LPManagementPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-gradient">LP Management</span>
          </h1>
          <p className="text-lg text-fg-secondary">
            Automated Aerodrome liquidity position management with auto-compounding and IL mitigation
          </p>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <MetricCard
            label="Total LP Value"
            value="$185,000"
            change={8.5}
            icon={<TrendingUp className="h-5 w-5" />}
            variant="TVL"
          />
          <MetricCard
            label="Average APY"
            value="22.4%"
            change={3.2}
            icon={<Zap className="h-5 w-5" />}
            variant="APY"
          />
          <MetricCard
            label="IL Mitigation"
            value="-2.1%"
            change={1.5}
            icon={<Target className="h-5 w-5" />}
          />
        </div>

        {/* Active LP Positions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Active LP Positions</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StrategyCard
              title="USDC/USDT Pool"
              description="Stable pair with auto-compounding enabled"
              status="active"
              apy={18.5}
              tvl={95000}
              icon={<Zap className="h-6 w-6" />}
            />
            <StrategyCard
              title="OKB/USDC Pool"
              description="Volatile pair with IL protection active"
              status="active"
              apy={35.2}
              tvl={90000}
              icon={<TrendingUp className="h-6 w-6" />}
            />
          </div>
        </div>

        {/* Create New LP Strategy */}
        <div className="glass-card p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Create LP Strategy</h2>
          
          <div className="space-y-6">
            {/* Pool Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Select Aerodrome Pool</label>
              <select className="input-field w-full">
                <option>USDC/USDT (Stable)</option>
                <option>OKB/USDC (Volatile)</option>
                <option>ETH/USDC (Volatile)</option>
                <option>DAI/USDC (Stable)</option>
              </select>
            </div>

            {/* Auto-Compound Settings */}
            <div>
              <label className="block text-sm font-medium mb-2">Auto-Compound Frequency</label>
              <div className="grid grid-cols-4 gap-4">
                <button className="glass-card p-4 hover:border-primary transition-colors duration-200">
                  <div className="font-semibold mb-1">Daily</div>
                  <div className="text-xs text-fg-secondary">24h</div>
                </button>
                <button className="glass-card p-4 border-primary">
                  <div className="font-semibold mb-1">Weekly</div>
                  <div className="text-xs text-fg-secondary">7d</div>
                </button>
                <button className="glass-card p-4 hover:border-primary transition-colors duration-200">
                  <div className="font-semibold mb-1">Bi-Weekly</div>
                  <div className="text-xs text-fg-secondary">14d</div>
                </button>
                <button className="glass-card p-4 hover:border-primary transition-colors duration-200">
                  <div className="font-semibold mb-1">Monthly</div>
                  <div className="text-xs text-fg-secondary">30d</div>
                </button>
              </div>
            </div>

            {/* IL Protection */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Impermanent Loss Threshold
              </label>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min="1" 
                  max="20" 
                  step="1" 
                  defaultValue="5"
                  className="flex-1"
                />
                <span className="font-mono text-error">5%</span>
              </div>
              <p className="text-sm text-fg-secondary mt-2">
                Rebalance LP ratio when IL exceeds this threshold
              </p>
            </div>

            {/* Initial Deposit */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Token A Amount</label>
                <input 
                  type="number" 
                  placeholder="0.0" 
                  className="input-field w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Token B Amount</label>
                <input 
                  type="number" 
                  placeholder="0.0" 
                  className="input-field w-full"
                />
              </div>
            </div>

            {/* Estimated Returns */}
            <div className="glass-card p-6 bg-primary bg-opacity-5">
              <h3 className="font-semibold mb-4">Estimated Returns</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-xs text-fg-secondary mb-1">Base APY</div>
                  <div className="text-lg font-bold text-success">22.4%</div>
                </div>
                <div>
                  <div className="text-xs text-fg-secondary mb-1">With Compounding</div>
                  <div className="text-lg font-bold text-primary">24.8%</div>
                </div>
                <div>
                  <div className="text-xs text-fg-secondary mb-1">Est. Gas/Year</div>
                  <div className="text-lg font-bold">0.05 OKB</div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button className="btn-primary flex-1">
                Deploy LP Strategy
              </button>
              <button className="btn-secondary">
                Simulate First
              </button>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="glass-card p-8">
          <h3 className="text-xl font-bold mb-4">LP Management Benefits</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="bg-success bg-opacity-10 rounded-lg p-3 w-fit mb-3">
                <Zap className="h-6 w-6 text-success" />
              </div>
              <h4 className="font-semibold mb-2">Auto-Compounding</h4>
              <p className="text-sm text-fg-secondary">
                Automatically claims and re-stakes rewards to maximize APY growth over time
              </p>
            </div>
            <div>
              <div className="bg-primary bg-opacity-10 rounded-lg p-3 w-fit mb-3">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">IL Mitigation</h4>
              <p className="text-sm text-fg-secondary">
                Dynamically rebalances LP ratios to minimize impermanent loss impact
              </p>
            </div>
            <div>
              <div className="bg-accent bg-opacity-10 rounded-lg p-3 w-fit mb-3">
                <TrendingUp className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-semibold mb-2">Gas Optimized</h4>
              <p className="text-sm text-fg-secondary">
                Leverages X Layer's low fees to make frequent compounding profitable
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
