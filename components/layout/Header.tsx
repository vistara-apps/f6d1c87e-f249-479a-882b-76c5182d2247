'use client';

import Link from 'next/link';
import { WalletConnect } from '@/components/wallet/WalletConnect';
import { TrendingUp } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-gray-700 bg-surface bg-opacity-50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <TrendingUp className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-gradient">YieldPilot</h1>
              <p className="text-xs text-fg-secondary">X Layer DeFi</p>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors duration-200">
              Dashboard
            </Link>
            <Link href="/rebalancer" className="text-sm font-medium hover:text-primary transition-colors duration-200">
              Rebalancer
            </Link>
            <Link href="/lp-management" className="text-sm font-medium hover:text-primary transition-colors duration-200">
              LP Management
            </Link>
            <Link href="/simulation" className="text-sm font-medium hover:text-primary transition-colors duration-200">
              Simulation
            </Link>
            <Link href="/yield-comparison" className="text-sm font-medium hover:text-primary transition-colors duration-200">
              Yields
            </Link>
          </nav>
          
          <WalletConnect />
        </div>
      </div>
    </header>
  );
}
