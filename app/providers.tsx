'use client';

import { OnchainKitProvider } from '@coinbase/onchainkit';
import { xlayer } from '@/lib/xlayer';
import { type ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <OnchainKitProvider 
      apiKey={process.env.NEXT_PUBLIC_ONCHAINKIT_API_KEY || 'cdp_demo_key'} 
      chain={xlayer}
    >
      {children}
    </OnchainKitProvider>
  );
}
