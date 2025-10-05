import { Header } from '@/components/layout/Header';
import { MetricCard } from '@/components/ui/MetricCard';
import { StrategyCard } from '@/components/ui/StrategyCard';
import { TrendingUp, Zap, Target, DollarSign } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4">
            Navigate X Layer DeFi with <span className="text-gradient">Automated Yield Optimization</span>
          </h1>
          <p className="text-lg text-fg-secondary max-w-3xl">
            Maximize your returns across lending, borrowing, and Aerodrome liquidity positions with intelligent strategy simulation and real-time analytics.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <MetricCard
            label="Total Value Locked"
            value="$2.4M"
            change={12.5}
            icon={<DollarSign className="h-5 w-5" />}
            variant="TVL"
          />
          <MetricCard
            label="Average APY"
            value="18.3%"
            change={3.2}
            icon={<TrendingUp className="h-5 w-5" />}
            variant="APY"
          />
          <MetricCard
            label="Active Strategies"
            value="47"
            icon={<Target className="h-5 w-5" />}
          />
          <MetricCard
            label="Avg Gas Cost"
            value="0.002 OKB"
            change={-15.3}
            icon={<Zap className="h-5 w-5" />}
            variant="GasCost"
          />
        </div>

        {/* Active Strategies */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Your Active Strategies</h2>
            <button className="btn-primary">
              Create New Strategy
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StrategyCard
              title="USDC Lending Optimizer"
              description="Auto-rebalances between Aave and Compound for maximum yield"
              status="active"
              apy={15.8}
              tvl={125000}
              icon={<TrendingUp className="h-6 w-6" />}
            />
            <StrategyCard
              title="Aerodrome USDC/USDT LP"
              description="Auto-compounds rewards and manages impermanent loss"
              status="active"
              apy={22.4}
              tvl={85000}
              icon={<Zap className="h-6 w-6" />}
            />
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Core Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-card p-6">
              <div className="bg-primary bg-opacity-10 rounded-lg p-3 w-fit mb-4">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Dynamic Rebalancing</h3>
              <p className="text-sm text-fg-secondary">
                Automatically shifts assets to highest yielding protocols on X Layer
              </p>
            </div>
            
            <div className="glass-card p-6">
              <div className="bg-success bg-opacity-10 rounded-lg p-3 w-fit mb-4">
                <Zap className="h-6 w-6 text-success" />
              </div>
              <h3 className="text-lg font-semibold mb-2">LP Auto-Compounding</h3>
              <p className="text-sm text-fg-secondary">
                Automated Aerodrome reward claiming and re-staking
              </p>
            </div>
            
            <div className="glass-card p-6">
              <div className="bg-accent bg-opacity-10 rounded-lg p-3 w-fit mb-4">
                <Target className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Strategy Backtesting</h3>
              <p className="text-sm text-fg-secondary">
                Test strategies with historical data and gas cost projections
              </p>
            </div>
            
            <div className="glass-card p-6">
              <div className="bg-primary bg-opacity-10 rounded-lg p-3 w-fit mb-4">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Yield Comparison</h3>
              <p className="text-sm text-fg-secondary">
                Real-time comparison of yields across all X Layer protocols
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="glass-card p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Optimize Your Yields?</h2>
          <p className="text-lg text-fg-secondary mb-6 max-w-2xl mx-auto">
            Connect your OKX Wallet to start deploying automated strategies on X Layer with minimal gas costs.
          </p>
          <button className="btn-primary">
            Get Started Now
          </button>
        </div>
      </main>
    </div>
  );
}
