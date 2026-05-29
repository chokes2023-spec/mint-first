     1|'use client';
     2|
     3|import { useState, useEffect, useCallback } from 'react';
     4|import { ToastContainer } from './toast-container';
     5|import { LandingPage } from './landing-page';
     6|import { Dashboard } from './dashboard';
     7|import { ScheduleModal } from './schedule-modal';
     8|import { SimulateModal } from './simulate-modal';
     9|import { WalletModal } from './wallet-modal';
    10|import type { MintEntry, Toast } from '@/lib/types';
    11|
    12|const DEMO_MINTS: MintEntry[] = [
    13|  {
    14|    id: '1',
    15|    projectName: 'Bored Ape YC',
    16|    contractAddress: '0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b',
    17|    mintFunction: 'publicMint',
    18|    quantity: 2,
    19|    maxGas: 35,
    20|    scheduledAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    21|    status: 'scheduled',
    22|  },
    23|  {
    24|    id: '2',
    25|    projectName: 'Pudgy Penguins S2',
    26|    contractAddress: '0x9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e',
    27|    mintFunction: 'mint',
    28|    quantity: 1,
    29|    maxGas: 50,
    30|    scheduledAt: new Date(Date.now() + 26 * 60 * 60 * 1000).toISOString(),
    31|    status: 'scheduled',
    32|  },
    33|];
    34|
    35|export function MintSchedulerApp() {
    36|  const [walletAddress, setWalletAddress] = useState<string | null>(null);
    37|  const [mints, setMints] = useState<MintEntry[]>(DEMO_MINTS);
    38|  const [toasts, setToasts] = useState<Toast[]>([]);
    39|  const [showScheduleModal, setShowScheduleModal] = useState(false);
    40|  const [showWalletModal, setShowWalletModal] = useState(false);
    41|  const [simulatingMint, setSimulatingMint] = useState<MintEntry | null>(null);
    42|
    43|  const addToast = useCallback((message: string, type: Toast['type']) => {
    44|    const id = Math.random().toString(36).slice(2);
    45|    setToasts((prev) => [...prev, { id, message, type }]);
    46|    setTimeout(() => {
    47|      setToasts((prev) => prev.filter((t) => t.id !== id));
    48|    }, 4000);
    49|  }, []);
    50|
    51|  const removeToast = useCallback((id: string) => {
    52|    setToasts((prev) => prev.filter((t) => t.id !== id));
    53|  }, []);
    54|
    55|  const handleConnectWallet = () => {
    56|    setShowWalletModal(true);
    57|  };
    58|
    59|  const handleWalletConnected = (address: string) => {
    60|    setWalletAddress(address);
    61|    setShowWalletModal(false);
    62|    addToast('Wallet connected to Ethereum', 'success');
    63|  };
    64|
    65|  const handleDisconnect = () => {
    66|    setWalletAddress(null);
    67|    addToast('Wallet disconnected', 'info');
    68|  };
    69|
    70|  const handleScheduleMint = (entry: Omit<MintEntry, 'id' | 'status'>) => {
    71|    const newMint: MintEntry = {
    72|      ...entry,
    73|      id: Math.random().toString(36).slice(2),
    74|      status: 'scheduled',
    75|    };
    76|    setMints((prev) => [newMint, ...prev]);
    77|    setShowScheduleModal(false);
    78|    addToast('Pre-sign complete ✓', 'success');
    79|    setTimeout(() => addToast(`${entry.projectName} mint scheduled successfully!`, 'success'), 600);
    80|  };
    81|
    82|  const handleSimulate = (mint: MintEntry) => {
    83|    setSimulatingMint(mint);
    84|  };
    85|
    86|  const handleSimulationComplete = (id: string, success: boolean, txHash?: string) => {
    87|    setMints((prev) =>
    88|      prev.map((m) =>
    89|        m.id === id ? { ...m, status: success ? 'success' : 'failed', txHash } : m
    90|      )
    91|    );
    92|    setSimulatingMint(null);
    93|    if (success) {
    94|      addToast(`Mint executed successfully! TX: ${txHash?.slice(0, 10)}...`, 'success');
    95|    } else {
    96|      addToast('Mint failed — gas too low or contract paused', 'error');
    97|    }
    98|  };
    99|
   100|  return (
   101|    <div className="min-h-screen bg-background text-foreground">
   102|      <ToastContainer toasts={toasts} onRemove={removeToast} />
   103|
   104|      {!walletAddress ? (
   105|        <LandingPage onConnect={handleConnectWallet} />
   106|      ) : (
   107|        <Dashboard
   108|          walletAddress={walletAddress}
   109|          mints={mints}
   110|          onDisconnect={handleDisconnect}
   111|          onScheduleNew={() => setShowScheduleModal(true)}
   112|          onSimulate={handleSimulate}
   113|        />
   114|      )}
   115|
   116|      {showWalletModal && (
   117|        <WalletModal
   118|          onConnect={handleWalletConnected}
   119|          onClose={() => setShowWalletModal(false)}
   120|        />
   121|      )}
   122|
   123|      {showScheduleModal && (
   124|        <ScheduleModal
   125|          onSubmit={handleScheduleMint}
   126|          onClose={() => setShowScheduleModal(false)}
   127|        />
   128|      )}
   129|
   130|      {simulatingMint && (
   131|        <SimulateModal
   132|          mint={simulatingMint}
   133|          onComplete={handleSimulationComplete}
   134|          onClose={() => setSimulatingMint(null)}
   135|        />
   136|      )}
   137|    </div>
   138|  );
   139|}
   140|