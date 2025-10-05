import { Header } from '@/components/layout/Header';
import { MetricCard } from '@/components/ui/MetricCard';
import { TrendingUp, Settings2, Zap } from 'lucide-react';

export default function RebalancerPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-gradient">Dynamic Rebalancer</span>
          </h1>
          <p className="text-lg text-fg-secondary">
            Automatically optimize your lending and borrowing positions across X Layer protocols
          </p>
        </div>

        {/* Current Performance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <MetricCard
            label="Current APY"
            value="15.8%"
            change={2.3}
            icon={<TrendingUp className="h-5 w-5" />}
            variant="APY"
          />
          <MetricCard
            label="Total Rebalances"
            value="23"
            icon={<Zap className="h-5 w-5" />}
          />
          <MetricCard
            label="Gas Saved"
            value="0.15 OKB"
            change={-12.5}
            icon={<Settings2 className="h-5 w-5" />}
            variant="GasCost"
          />
        </div>

        {/* Configuration Form */}
        <div className="glass-card p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Rebalancer Configuration</h2>
          
          <div className="space-y-6">
            {/* Asset Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Select Asset</label>
              <select className="input-field w-full">
                <option>USDC</option>
                <option>USDT</option>
                <option>DAI</option>
                <option>OKB</option>
              </select>
            </div>

            {/* Protocol Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Target Protocols</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="flex items-center gap-2 glass-card p-4 cursor-pointer hover:border-primary transition-colors duration-200">
                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                  <span>Aave X Layer</span>
                </label>
                <label className="flex items-center gap-2 glass-card p-4 cursor-pointer hover:border-primary transition-colors duration-200">
                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                  <span>Compound X Layer</span>
                </label>
              </div>
            </div>

            {/* Rebalance Threshold */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Rebalance Threshold (APY Difference)
              </label>
              <div className="flex items-center gap-4">
                <input 
                  type="range" 
                  min="0.1" 
                  max="5" 
                  step="0.1" 
                  defaultValue="0.5"
                  className="flex-1"
                />
                <span className="font-mono text-primary">0.5%</span>
              </div>
              <p className="text-sm text-fg-secondary mt-2">
                Rebalance when APY difference exceeds this threshold
              </p>
            </div>

            {/* Risk Level */}
            <div>
              <label className="block text-sm font-medium mb-2">Risk Level</label>
              <div className="grid grid-cols-3 gap-4">
                <button className="glass-card p-4 hover:border-success transition-colors duration-200">
                  <div className="text-success font-semibold mb-1">Low</div>
                  <div className="text-xs text-fg-secondary">Conservative</div>
                </button>
                <button className="glass-card p-4 border-primary">
                  <div className="text-primary font-semibold mb-1">Medium</div>
                  <div className="text-xs text-fg-secondary">Balanced</div>
                </button>
                <button className="glass-card p-4 hover:border-accent transition-colors duration-200">
                  <div className="text-accent font-semibold mb-1">High</div>
                  <div className="text-xs text-fg-secondary">Aggressive</div>
                </button>
              </div>
            </div>

            {/* Max Gas Price */}
            <div>
              <label className="block text-sm font-medium mb-2">Max Gas Price (OKB)</label>
              <input 
                type="number" 
                placeholder="0.01" 
                step="0.001"
                className="input-field w-full"
              />
              <p className="text-sm text-fg-secondary mt-2">
                Skip rebalancing if gas price exceeds this limit
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button className="btn-primary flex-1">
                Activate Rebalancer
              </button>
              <button className="btn-secondary">
                Save as Draft
              </button>
            </div>
          </div>
        </div>

        {/* How It Works */}
        <div className="glass-card p-8">
          <h3 className="text-xl font-bold mb-4">How Dynamic Rebalancing Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="bg-primary bg-opacity-10 rounded-lg p-3 w-fit mb-3">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold mb-2">1. Monitor Rates</h4>
              <p className="text-sm text-fg-secondary">
                Continuously tracks interest rates across all selected protocols on X Layer
              </p>
            </div>
            <div>
              <div className="bg-success bg-opacity-10 rounded-lg p-3 w-fit mb-3">
                <Zap className="h-6 w-6 text-success" />
              </div>
              <h4 className="font-semibold mb-2">2. Execute Rebalance</h4>
              <p className="text-sm text-fg-secondary">
                Automatically moves funds when APY difference exceeds your threshold
              </p>
            </div>
            <div>
              <div className="bg-accent bg-opacity-10 rounded-lg p-3 w-fit mb-3">
                <Settings2 className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-semibold mb-2">3. Optimize Gas</h4>
              <p className="text-sm text-fg-secondary">
                Leverages X Layer's low gas costs to make frequent rebalancing profitable
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
