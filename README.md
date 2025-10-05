# X Layer YieldPilot

Navigate and conquer X Layer DeFi with automated yield optimization and intelligent strategy simulation.

## Features

- **Dynamic Lending/Borrowing Rebalancer**: Automatically optimizes interest rates across X Layer protocols
- **Aerodrome LP Management**: Auto-compounds rewards and mitigates impermanent loss
- **Gas-Optimized Strategy Backtesting**: Test strategies with historical data and accurate gas projections
- **Cross-Protocol Yield Comparison**: Real-time yield opportunities across all X Layer protocols

## Tech Stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- OnchainKit (Coinbase)
- Wagmi & Viem
- X Layer (Chain ID: 196)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your OnchainKit API key to `.env.local`

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## X Layer Integration

- **Chain ID**: 196
- **RPC**: https://rpc.xlayer.tech
- **Gas Token**: OKB
- **Explorer**: https://www.okx.com/explorer/xlayer

## Wallet Support

- OKX Wallet (Primary)
- WalletConnect (Secondary)

## Design System

The app uses a BASE theme with:
- Dark blue background (#0d1117)
- Base blue accents (#0052ff)
- Rounded borders and modern UI
- Mobile-first responsive design

## License

MIT
