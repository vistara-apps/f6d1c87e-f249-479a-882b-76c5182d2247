export interface UserConfiguration {
  walletAddress: string;
  rebalancerSettings: RebalancerSettings;
  lpManagerSettings: LPManagerSettings;
}

export interface RebalancerSettings {
  enabled: boolean;
  targetProtocols: string[];
  rebalanceThreshold: number;
  riskLevel: 'low' | 'medium' | 'high';
  maxGasPrice: number;
}

export interface LPManagerSettings {
  enabled: boolean;
  autoCompoundFrequency: number;
  impermanentLossThreshold: number;
  targetPools: string[];
}

export interface StrategyInstance {
  id: string;
  strategyType: 'Lending/Borrowing' | 'Aerodrome LP';
  associatedVaultAddress: string;
  parameters: Record<string, any>;
  status: 'active' | 'paused' | 'draft';
  createdAt: number;
  updatedAt: number;
}

export interface ProtocolData {
  protocolName: string;
  asset: string;
  currentAPY: number;
  currentLPAPY?: number;
  contractAddress: string;
  tvl: number;
  lastUpdated: number;
}

export interface TransactionLog {
  strategyInstanceId: string;
  transactionHash: string;
  action: 'rebalance' | 'compound' | 'deposit' | 'withdraw';
  gasUsed: number;
  gasPrice: number;
  timestamp: number;
  status: 'pending' | 'success' | 'failed';
  profit?: number;
}

export interface YieldOpportunity {
  protocol: string;
  asset: string;
  apy: number;
  netAPY: number;
  estimatedGasCost: number;
  tvl: number;
  risk: 'low' | 'medium' | 'high';
}

export interface BacktestResult {
  strategyType: string;
  initialCapital: number;
  finalValue: number;
  totalReturn: number;
  netAPY: number;
  totalGasCost: number;
  transactionCount: number;
  impermanentLoss?: number;
  timeRange: {
    start: number;
    end: number;
  };
}
