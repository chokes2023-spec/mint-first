     1|'use client';
     2|
     3|import { useState } from 'react';
     4|import type { MintEntry, MintStatus } from '@/lib/types';
     5|
     6|interface DashboardProps {
     7|  walletAddress: string;
     8|  mints: MintEntry[];
     9|  onDisconnect: () => void;
    10|  onScheduleNew: () => void;
    11|  onSimulate: (mint: MintEntry) => void;
    12|}
    13|
    14|function truncateAddress(addr: string) {
    15|  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
    16|}
    17|
    18|function formatUTC(iso: string) {
    19|  const d = new Date(iso);
    20|  return d.toUTCString().replace(' GMT', ' UTC');
    21|}
    22|
    23|function StatusBadge({ status }: { status: MintStatus }) {
    24|  const styles: Record<MintStatus, string> = {
    25|    scheduled: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    26|    live: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
    27|    success: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
    28|    failed: 'bg-red-500/10 text-red-400 border-red-500/30',
    29|  };
    30|  const labels: Record<MintStatus, string> = {
    31|    scheduled: '⏰ Scheduled',
    32|    live: '🔴 Live',
    33|    success: '✅ Success',
    34|    failed: '❌ Failed',
    35|  };
    36|  return (
    37|    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[status]}`}>
    38|      {labels[status]}
    39|    </span>
    40|  );
    41|}
    42|
    43|export function Dashboard({ walletAddress, mints, onDisconnect, onScheduleNew, onSimulate }: DashboardProps) {
    44|  const [showDisconnectMenu, setShowDisconnectMenu] = useState(false);
    45|
    46|  const stats = {
    47|    total: mints.length,
    48|    scheduled: mints.filter((m) => m.status === 'scheduled').length,
    49|    success: mints.filter((m) => m.status === 'success').length,
    50|    failed: mints.filter((m) => m.status === 'failed').length,
    51|  };
    52|
    53|  return (
    54|    <div className="min-h-screen flex flex-col">
    55|      {/* Top bar */}
    56|      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
    57|        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
    58|          {/* Logo */}
    59|          <div className="flex items-center gap-2 shrink-0">
    60|            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
    61|              <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    62|                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    63|              </svg>
    64|            </div>
    65|            <span className="font-bold text-lg tracking-tight hidden sm:block">Mint First</span>
    66|          </div>
    67|
    68|          <div className="flex items-center gap-3 ml-auto">
    69|            {/* Chain badge */}
    70|            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-semibold">
    71|              <div className="w-2 h-2 rounded-full bg-blue-400" />
    72|              Ethereum
    73|            </div>
    74|
    75|            {/* Wallet address */}
    76|            <div className="relative">
    77|              <button
    78|                onClick={() => setShowDisconnectMenu(!showDisconnectMenu)}
    79|                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border bg-muted/30 hover:border-blue-500/30 transition-all duration-200 text-sm font-mono"
    80|              >
    81|                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
    82|                <span className="hidden sm:block">{truncateAddress(walletAddress)}</span>
    83|                <span className="sm:hidden">{walletAddress.slice(0, 6)}...</span>
    84|                <svg className="w-3 h-3 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    85|                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    86|                </svg>
    87|              </button>
    88|              {showDisconnectMenu && (
    89|                <div className="absolute right-0 top-full mt-2 w-40 bg-card border border-border rounded-xl shadow-xl overflow-hidden z-50">
    90|                  <button
    91|                    onClick={() => { setShowDisconnectMenu(false); onDisconnect(); }}
    92|                    className="w-full px-4 py-3 text-sm text-left text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-2"
    93|                  >
    94|                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    95|                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
    96|                    </svg>
    97|                    Disconnect
    98|                  </button>
    99|                </div>
   100|              )}
   101|            </div>
   102|
   103|            {/* Schedule button */}
   104|            <button
   105|              onClick={onScheduleNew}
   106|              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500 text-white font-bold text-sm neon-glow hover:scale-105 transition-all duration-200 active:scale-95"
   107|            >
   108|              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
   109|                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
   110|              </svg>
   111|              <span className="hidden sm:block">Schedule New Mint</span>
   112|              <span className="sm:hidden">New</span>
   113|            </button>
   114|          </div>
   115|        </div>
   116|      </header>
   117|
   118|      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8">
   119|        {/* Stats */}
   120|        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
   121|          {[
   122|            { label: 'Total Scheduled', value: stats.total, color: 'text-foreground' },
   123|            { label: 'Pending', value: stats.scheduled, color: 'text-blue-400' },
   124|            { label: 'Successful', value: stats.success, color: 'text-blue-400' },
   125|            { label: 'Failed', value: stats.failed, color: 'text-red-400' },
   126|          ].map((stat) => (
   127|            <div key={stat.label} className="p-4 rounded-xl border border-border bg-card">
   128|              <div className={`text-2xl font-black ${stat.color}`}>{stat.value}</div>
   129|              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
   130|            </div>
   131|          ))}
   132|        </div>
   133|
   134|        {/* Mints list */}
   135|        <div className="flex items-center justify-between mb-4">
   136|          <h2 className="font-bold text-lg">Your Scheduled Mints</h2>
   137|          <span className="text-xs text-muted-foreground">{mints.length} total</span>
   138|        </div>
   139|
   140|        {mints.length === 0 ? (
   141|          <div className="flex flex-col items-center justify-center py-24 border border-dashed border-border rounded-2xl text-center">
   142|            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
   143|              <svg className="w-8 h-8 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
   144|                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
   145|              </svg>
   146|            </div>
   147|            <h3 className="font-bold text-lg mb-2">No mints scheduled yet</h3>
   148|            <p className="text-muted-foreground text-sm mb-6 max-w-xs">
   149|              Schedule your first NFT mint and Mint First will execute it automatically when it goes live.
   150|            </p>
   151|            <button
   152|              onClick={onScheduleNew}
   153|              className="px-6 py-3 rounded-xl bg-blue-500 text-white font-bold text-sm neon-glow hover:scale-105 transition-all duration-200"
   154|            >
   155|              Schedule Your First Mint
   156|            </button>
   157|          </div>
   158|        ) : (
   159|          <div className="flex flex-col gap-3">
   160|            {mints.map((mint) => (
   161|              <MintCard key={mint.id} mint={mint} onSimulate={onSimulate} />
   162|            ))}
   163|          </div>
   164|        )}
   165|      </main>
   166|    </div>
   167|  );
   168|}
   169|
   170|function MintCard({ mint, onSimulate }: { mint: MintEntry; onSimulate: (m: MintEntry) => void }) {
   171|  const [copied, setCopied] = useState(false);
   172|
   173|  const copyAddress = () => {
   174|    navigator.clipboard.writeText(mint.contractAddress).catch(() => {});
   175|    setCopied(true);
   176|    setTimeout(() => setCopied(false), 1500);
   177|  };
   178|
   179|  return (
   180|    <div className="p-5 rounded-2xl border border-border bg-card card-hover transition-all duration-200">
   181|      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
   182|        {/* Left: project info */}
   183|        <div className="flex-1 min-w-0">
   184|          <div className="flex items-center gap-3 mb-2">
   185|            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-border flex items-center justify-center text-sm font-bold shrink-0">
   186|              {mint.projectName.slice(0, 2).toUpperCase()}
   187|            </div>
   188|            <div className="min-w-0">
   189|              <div className="font-bold truncate">{mint.projectName}</div>
   190|              <button
   191|                onClick={copyAddress}
   192|                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors font-mono"
   193|              >
   194|                {truncateAddress(mint.contractAddress)}
   195|                <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
   196|                  {copied ? (
   197|                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
   198|                  ) : (
   199|                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
   200|                  )}
   201|                </svg>
   202|              </button>
   203|            </div>
   204|          </div>
   205|
   206|          {/* Meta row */}
   207|          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
   208|            <span>
   209|              <span className="text-foreground/60">fn:</span>{' '}
   210|              <span className="font-mono text-purple-400">{mint.mintFunction}()</span>
   211|            </span>
   212|            <span>
   213|              <span className="text-foreground/60">qty:</span>{' '}
   214|              <span className="font-semibold text-foreground">{mint.quantity}</span>
   215|            </span>
   216|            <span>
   217|              <span className="text-foreground/60">max gas:</span>{' '}
   218|              <span className="font-semibold text-foreground">{mint.maxGas} gwei</span>
   219|            </span>
   220|            <span>
   221|              <span className="text-foreground/60">time:</span>{' '}
   222|              <span className="text-foreground">{formatUTC(mint.scheduledAt)}</span>
   223|            </span>
   224|          </div>
   225|
   226|          {mint.txHash && (
   227|            <div className="mt-2 text-xs font-mono text-blue-400/70">
   228|              TX: {mint.txHash}
   229|            </div>
   230|          )}
   231|        </div>
   232|
   233|        {/* Right: status + action */}
   234|        <div className="flex items-center gap-3 shrink-0">
   235|          <StatusBadge status={mint.status} />
   236|          {(mint.status === 'scheduled' || mint.status === 'failed') && (
   237|            <button
   238|              onClick={() => onSimulate(mint)}
   239|              className="px-3 py-1.5 rounded-lg border border-blue-500/30 bg-blue-500/5 text-blue-400 text-xs font-semibold hover:bg-blue-500/10 hover:border-blue-500/50 transition-all duration-200 whitespace-nowrap"
   240|            >
   241|              {mint.status === 'failed' ? '↺ Retry' : '▶ Simulate'}
   242|            </button>
   243|          )}
   244|        </div>
   245|      </div>
   246|    </div>
   247|  );
   248|}
   249|
   250|function truncateAddress(addr: string) {
   251|  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
   252|}
   253|
   254|function formatUTC(iso: string) {
   255|  const d = new Date(iso);
   256|  return d.toUTCString().replace(' GMT', ' UTC');
   257|}
   258|