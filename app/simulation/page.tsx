import { Header } from '@/components/layout/Header';
import { MetricCard } from '@/components/ui/MetricCard';
import { TrendingUp, Target, Zap, DollarSign } from 'lucide-react';

export default function SimulationPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">
            <span className="text-gradient">Strategy Backtesting</span>
          </h1>
          <p className="text-lg text-fg-secondary">
            Test your DeFi strategies with historical X Layer data and accurate gas cost projections
          </p>
        </div>

        {/* Simulation Configuration */}
        <div className="glass-card p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6">Configure Simulation</h2>
          
          <div className="space-y-6">
            {/* Strategy Type */}
            <div>
              <label className="block text-sm font-medium mb-2">Strategy Type</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button className="glass-card p-4 border-primary">
                  <div className="text-primary font-semibold mb-1">Lending/Borrowing</div>
                  <div className="text-xs text-fg-secondary">Optimize interest rates</div>
                </button>
                <button className="glass-card p-4 hover:border-primary transition-colors duration-200">
                  <div className="font-semibold mb-1">Aerodrome LP</div>
                  <div className="text-xs text-fg-secondary">Liquidity provision</div>
                </button>
                <button className="glass-card p-4 hover:border-primary transition-colors duration-200">
                  <div className="font-semibold mb-1">Combined</div>
                  <div className="text-xs text-fg-secondary">Multi-strategy</div>
                </button>
              </div>
            </div>

            {/* Initial Capital */}
            <div>
              <label className="block text-sm font-medium mb-2">Initial Capital (USD)</label>
              <input 
                type="number" 
                placeholder="10000" 
                className="input-field w-full"
              />
            </div>

            {/* Asset Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Primary Asset</label>
              <select className="input-field w-full">
                <option>USDC</option>
                <option>USDT</option>
                <option>DAI</option>
                <option>OKB</option>
              </select>
            </div>

            {/* Time Range */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Start Date</label>
                <input 
                  type="date" 
                  className="input-field w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">End Date</label>
                <input 
                  type="date" 
                  className="input-field w-full"
                />
              </div>
            </div>

            {/* Strategy Parameters */}
            <div>
              <label className="block text-sm font-medium mb-2">Rebalance Frequency</label>
              <select className="input-field w-full">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Bi-Weekly</option>
                <option>Monthly</option>
              </select>
            </div>

            {/* Run Simulation */}
            <button className="btn-primary w-full">
              Run Backtest Simulation
            </button>
          </div>
        </div>

        {/* Simulation Results */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Simulation Results</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <MetricCard
              label="Final Value"
              value="$12,450"
              change={24.5}
              icon={<DollarSign className="h-5 w-5" />}
              variant="TVL"
            />
            <MetricCard
              label="Net APY"
              value="18.3%"
              icon={<TrendingUp className="h-5 w-5" />}
              variant="APY"
            />
            <MetricCard
              label="Total Gas Cost"
              value="0.15 OKB"
              icon={<Zap className="h-5 w-5" />}
              variant="GasCost"
            />
            <MetricCard
              label="Transactions"
              value="47"
              icon={<Target className="h-5 w-5" />}
            />
          </div>

          {/* Performance Chart Placeholder */}
          <div className="glass-card p-8 mb-6">
            <h3 className="text-lg font-semibold mb-4">Performance Over Time</h3>
            <div className="h-64 flex items-center justify-center bg-surface bg-opacity-50 rounded-lg">
              <p className="text-fg-secondary">Chart visualization would appear here</p>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="glass-card p-8">
            <h3 className="text-lg font-semibold mb-4">Detailed Breakdown</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-gray-700">
                <span className="text-fg-secondary">Initial Capital</span>
                <span className="font-mono font-semibold">$10,000.00</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-700">
                <span className="text-fg-secondary">Interest Earned</span>
                <span className="font-mono font-semibold text-success">+$2,580.00</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-700">
                <span className="text-fg-secondary">Gas Costs (OKB)</span>
                <span className="font-mono font-semibold text-error">-0.15 OKB</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-700">
                <span className="text-fg-secondary">Gas Costs (USD)</span>
                <span className="font-mono font-semibold text-error">-$12.00</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-700">
                <span className="text-fg-secondary">Platform Fees (0.2%)</span>
                <span className="font-mono font-semibold text-error">-$5.16</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="font-semibold">Final Value</span>
                <span className="font-mono font-bold text-xl text-primary">$12,562.84</span>
              </div>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="glass-card p-8">
          <h3 className="text-xl font-bold mb-4">Simulation Insights</h3>
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="bg-success bg-opacity-10 rounded-lg p-2 h-fit">
                <TrendingUp className="h-5 w-5 text-success" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Optimal Performance</h4>
                <p className="text-sm text-fg-secondary">
                  Your strategy would have outperformed a simple hold strategy by 12.3% over this period.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-primary bg-opacity-10 rounded-lg p-2 h-fit">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Gas Efficiency</h4>
                <p className="text-sm text-fg-secondary">
                  X Layer's low gas costs made 47 rebalancing transactions economically viable, 
                  contributing to higher net returns.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-accent bg-opacity-10 rounded-lg p-2 h-fit">
                <Target className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h4 className="font-semibold mb-1">Recommendation</h4>
                <p className="text-sm text-fg-secondary">
                  Consider deploying this strategy with real funds. Historical performance suggests 
                  strong potential for consistent returns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
