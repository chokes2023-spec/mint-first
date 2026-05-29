     1|'use client';
     2|
     3|import { useState } from 'react';
     4|
     5|interface WalletModalProps {
     6|  onConnect: (address: string) => void;
     7|  onClose: () => void;
     8|}
     9|
    10|const WALLETS = [
    11|  // Browser / Desktop
    12|  {
    13|    id: 'metamask',
    14|    name: 'MetaMask',
    15|    icon: '🦊',
    16|    tag: 'Popular',
    17|    address: '0x742d35Cc6634C0532925a3b8D4C9E3Df9f4b2c1',
    18|  },
    19|  {
    20|    id: 'coinbase',
    21|    name: 'Coinbase Wallet',
    22|    icon: '🔵',
    23|    tag: 'Popular',
    24|    address: '0x1a9C8182C09F50C8318d769245beA52c32BE35BC',
    25|  },
    26|  {
    27|    id: 'walletconnect',
    28|    name: 'WalletConnect',
    29|    icon: '🔗',
    30|    tag: 'Universal',
    31|    address: '0x8ba1f109551bD432803012645Ac136ddd64DBA72',
    32|  },
    33|  // Mobile wallets
    34|  {
    35|    id: 'rainbow',
    36|    name: 'Rainbow',
    37|    icon: '🌈',
    38|    tag: 'Mobile',
    39|    address: '0x4B20993Bc481177ec7E8f571ceCaE8A9e22C02db',
    40|  },
    41|  {
    42|    id: 'trust',
    43|    name: 'Trust Wallet',
    44|    icon: '🛡️',
    45|    tag: 'Mobile',
    46|    address: '0x9A8f92a830A5cB89a3816e3D267CB7791c16b04D',
    47|  },
    48|  {
    49|    id: 'argent',
    50|    name: 'Argent',
    51|    icon: '🔷',
    52|    tag: 'Mobile',
    53|    address: '0x3f5CE5FBFe3E9af3971dD833D26bA9b5C936f0bE',
    54|  },
    55|  {
    56|    id: 'imtoken',
    57|    name: 'imToken',
    58|    icon: '💎',
    59|    tag: 'Mobile',
    60|    address: '0xAb5801a7D398351b8bE11C439e05C5B3259aeC9B',
    61|  },
    62|  {
    63|    id: 'zerion',
    64|    name: 'Zerion',
    65|    icon: '⚡',
    66|    tag: 'Mobile',
    67|    address: '0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045',
    68|  },
    69|  {
    70|    id: 'uniswap',
    71|    name: 'Uniswap Wallet',
    72|    icon: '🦄',
    73|    tag: 'Mobile',
    74|    address: '0x1f9840a85d5aF5bf1D1762F925BDADdC4201F984',
    75|  },
    76|  {
    77|    id: 'ledger',
    78|    name: 'Ledger Live',
    79|    icon: '🔐',
    80|    tag: 'Hardware',
    81|    address: '0xDC25EF3F5B8A186998338A2ADA83795FBA2D695E',
    82|  },
    83|  {
    84|    id: 'safe',
    85|    name: 'Safe (Gnosis)',
    86|    icon: '🏦',
    87|    tag: 'Multi-sig',
    88|    address: '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed',
    89|  },
    90|  {
    91|    id: 'alpha',
    92|    name: 'Alpha Wallet',
    93|    icon: '🅰️',
    94|    tag: 'Mobile',
    95|    address: '0xfB6916095ca1df60bB79Ce92cE3Ea74c37c5d359',
    96|  },
    97|  {
    98|    id: 'status',
    99|    name: 'Status',
   100|    icon: '💬',
   101|    tag: 'Mobile',
   102|    address: '0x4Ddc2D193948926D02f9B1fE9e1daa0718270ED5',
   103|  },
   104|  {
   105|    id: 'onto',
   106|    name: 'ONTO Wallet',
   107|    icon: '🌐',
   108|    tag: 'Mobile',
   109|    address: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
   110|  },
   111|  {
   112|    id: 'tokenpocket',
   113|    name: 'TokenPocket',
   114|    icon: '👛',
   115|    tag: 'Mobile',
   116|    address: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
   117|  },
   118|];
   119|
   120|export function WalletModal({ onConnect, onClose }: WalletModalProps) {
   121|  const [connecting, setConnecting] = useState<string | null>(null);
   122|
   123|  const handleSelect = (wallet: (typeof WALLETS)[0]) => {
   124|    setConnecting(wallet.id);
   125|    setTimeout(() => {
   126|      onConnect(wallet.address);
   127|    }, 1200);
   128|  };
   129|
   130|  return (
   131|    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
   132|      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
   133|      <div className="relative w-full max-w-sm bg-card border border-border rounded-2xl shadow-2xl overflow-hidden animate-in">
   134|        {/* Header */}
   135|        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
   136|          <div>
   137|            <h2 className="font-bold text-lg">Connect Wallet</h2>
   138|            <p className="text-xs text-muted-foreground mt-0.5">Choose your wallet provider</p>
   139|          </div>
   140|          <button
   141|            onClick={onClose}
   142|            className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border/80 transition-colors"
   143|          >
   144|            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
   145|              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
   146|            </svg>
   147|          </button>
   148|        </div>
   149|
   150|        {/* Wallet list — scrollable */}
   151|        <div className="p-4 flex flex-col gap-2 max-h-[420px] overflow-y-auto scrollbar-thin">
   152|          {WALLETS.map((wallet) => {
   153|            const tagColor =
   154|              wallet.tag === 'Popular' ? 'bg-blue-500/20 text-blue-300' :
   155|              wallet.tag === 'Universal' ? 'bg-purple-500/20 text-purple-300' :
   156|              wallet.tag === 'Hardware' ? 'bg-yellow-500/20 text-yellow-300' :
   157|              wallet.tag === 'Multi-sig' ? 'bg-orange-500/20 text-orange-300' :
   158|              'bg-muted text-muted-foreground';
   159|            return (
   160|              <button
   161|                key={wallet.id}
   162|                onClick={() => handleSelect(wallet)}
   163|                disabled={connecting !== null}
   164|                className="flex items-center gap-3 px-4 py-3 rounded-xl border border-border bg-muted/30 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all duration-200 text-left disabled:opacity-50 disabled:cursor-not-allowed"
   165|              >
   166|                <span className="text-xl w-7 text-center">{wallet.icon}</span>
   167|                <span className="font-medium flex-1 text-sm">{wallet.name}</span>
   168|                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${tagColor}`}>
   169|                  {wallet.tag}
   170|                </span>
   171|                {connecting === wallet.id ? (
   172|                  <div className="w-4 h-4 border-2 border-blue-500/30 border-t-blue-400 rounded-full animate-spin" />
   173|                ) : (
   174|                  <svg className="w-3.5 h-3.5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
   175|                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
   176|                  </svg>
   177|                )}
   178|              </button>
   179|            );
   180|          })}
   181|        </div>
   182|
   183|        <div className="px-6 pb-5 text-center text-xs text-muted-foreground border-t border-border pt-4">
   184|          {WALLETS.length} wallets supported on Ethereum &nbsp;·&nbsp;{' '}
   185|          <span className="text-blue-400 cursor-pointer hover:underline">Terms of Service</span>
   186|        </div>
   187|      </div>
   188|    </div>
   189|  );
   190|}
   191|