'use client';

import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Avatar, Address } from '@coinbase/onchainkit/identity';

export function WalletConnect() {
  return (
    <Wallet>
      <ConnectWallet>
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6" />
          <Name className="text-sm font-medium" />
        </div>
      </ConnectWallet>
    </Wallet>
  );
}
