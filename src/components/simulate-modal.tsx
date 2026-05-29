     1|'use client';
     2|
     3|import { useEffect, useState } from 'react';
     4|import type { MintEntry } from '@/lib/types';
     5|
     6|interface SimulateModalProps {
     7|  mint: MintEntry;
     8|  onComplete: (id: string, success: boolean, txHash?: string) => void;
     9|  onClose: () => void;
    10|}
    11|
    12|type SimStep = 'monitoring' | 'broadcasting' | 'success' | 'failed';
    13|
    14|const FAIL_REASONS = [
    15|  'Gas price too low — contract rejected transaction',
    16|  'Contract paused by owner',
    17|  'Max supply reached before broadcast',
    18|  'Nonce conflict — transaction dropped',
    19|];
    20|
    21|function randomTxHash() {
    22|  const chars = '0123456789abcdef';
    23|  let hash = '0x';
    24|  for (let i = 0; i < 64; i++) hash += chars[Math.floor(Math.random() * 16)];
    25|  return hash;
    26|}
    27|
    28|function randomTokenId() {
    29|  return Math.floor(Math.random() * 9999) + 1;
    30|}
    31|
    32|export function SimulateModal({ mint, onComplete, onClose }: SimulateModalProps) {
    33|  const [step, setStep] = useState<SimStep>('monitoring');
    34|  const [txHash, setTxHash] = useState('');
    35|  const [tokenId, setTokenId] = useState(0);
    36|  const [failReason, setFailReason] = useState('');
    37|  const [isDone, setIsDone] = useState(false);
    38|
    39|  useEffect(() => {
    40|    const t1 = setTimeout(() => {
    41|      setStep('broadcasting');
    42|    }, 2000);
    43|
    44|    const t2 = setTimeout(() => {
    45|      const success = Math.random() < 0.8;
    46|      if (success) {
    47|        const hash = randomTxHash();
    48|        const id = randomTokenId();
    49|        setTxHash(hash);
    50|        setTokenId(id);
    51|        setStep('success');
    52|        setTimeout(() => {
    53|          setIsDone(true);
    54|          onComplete(mint.id, true, hash);
    55|        }, 2500);
    56|      } else {
    57|        const reason = FAIL_REASONS[Math.floor(Math.random() * FAIL_REASONS.length)];
    58|        setFailReason(reason);
    59|        setStep('failed');
    60|        setTimeout(() => setIsDone(true), 500);
    61|      }
    62|    }, 4000);
    63|
    64|    return () => {
    65|      clearTimeout(t1);
    66|      clearTimeout(t2);
    67|    };
    68|  }, [mint.id, onComplete]);
    69|
    70|  const handleClose = () => {
    71|    if (isDone || step === 'failed') {
    72|      if (step === 'failed') onComplete(mint.id, false);
    73|      onClose();
    74|    }
    75|  };
    76|
    77|  return (
    78|    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    79|      <div
    80|        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
    81|        onClick={isDone || step === 'failed' ? handleClose : undefined}
    82|      />
    83|
    84|      <div className="relative w-full max-w-md bg-card border border-border rounded-2xl shadow-2xl overflow-hidden animate-in">
    85|        {/* Header */}
    86|        <div className="px-6 py-5 border-b border-border">
    87|          <div className="flex items-center gap-3">
    88|            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-border flex items-center justify-center text-sm font-bold">
    89|              {mint.projectName.slice(0, 2).toUpperCase()}
    90|            </div>
    91|            <div>
    92|              <h2 className="font-bold">{mint.projectName}</h2>
    93|              <p className="text-xs text-muted-foreground">Mint Execution Simulation</p>
    94|            </div>
    95|          </div>
    96|        </div>
    97|
    98|        {/* Steps */}
    99|        <div className="p-6">
   100|          {/* Step 1: Monitoring */}
   101|          <SimStepRow
   102|            label="Monitoring contract..."
   103|            status={
   104|              step === 'monitoring'
   105|                ? 'active'
   106|                : step === 'broadcasting' || step === 'success' || step === 'failed'
   107|                ? 'done'
   108|                : 'pending'
   109|            }
   110|          />
   111|
   112|          {/* Step 2: Broadcasting */}
   113|          <SimStepRow
   114|            label="Mint is live! Broadcasting transaction..."
   115|            status={
   116|              step === 'broadcasting'
   117|                ? 'active'
   118|                : step === 'success' || step === 'failed'
   119|                ? 'done'
   120|                : 'pending'
   121|            }
   122|          />
   123|
   124|          {/* Result */}
   125|          {step === 'success' && (
   126|            <div className="mt-6 p-5 rounded-xl border border-blue-500/30 bg-blue-500/5 animate-in">
   127|              <div className="flex items-center gap-3 mb-4">
   128|                <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
   129|                  <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
   130|                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
   131|                  </svg>
   132|                </div>
   133|                <div>
   134|                  <div className="font-bold text-blue-400">Mint Successful!</div>
   135|                  <div className="text-xs text-muted-foreground">Token minted on Ethereum</div>
   136|                </div>
   137|              </div>
   138|              <div className="space-y-2 text-xs font-mono">
   139|                <div className="flex gap-2">
   140|                  <span className="text-muted-foreground shrink-0">Token ID:</span>
   141|                  <span className="text-blue-400 font-bold">#{tokenId}</span>
   142|                </div>
   143|                <div className="flex gap-2">
   144|                  <span className="text-muted-foreground shrink-0">TX Hash:</span>
   145|                  <span className="text-foreground/80 break-all">{txHash.slice(0, 20)}...{txHash.slice(-8)}</span>
   146|                </div>
   147|                <div className="flex gap-2">
   148|                  <span className="text-muted-foreground shrink-0">Gas Used:</span>
   149|                  <span className="text-foreground/80">{mint.maxGas - Math.floor(Math.random() * 5)} gwei</span>
   150|                </div>
   151|              </div>
   152|            </div>
   153|          )}
   154|
   155|          {step === 'failed' && (
   156|            <div className="mt-6 p-5 rounded-xl border border-red-500/30 bg-red-500/5 animate-in">
   157|              <div className="flex items-center gap-3 mb-4">
   158|                <div className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/40 flex items-center justify-center">
   159|                  <svg className="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
   160|                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
   161|                  </svg>
   162|                </div>
   163|                <div>
   164|                  <div className="font-bold text-red-400">Mint Failed</div>
   165|                  <div className="text-xs text-muted-foreground">Transaction reverted</div>
   166|                </div>
   167|              </div>
   168|              <p className="text-xs text-red-400/80 mb-3">{failReason}</p>
   169|              <p className="text-xs text-muted-foreground">
   170|                💡 Try increasing your max gas price or reschedule for a less congested time.
   171|              </p>
   172|            </div>
   173|          )}
   174|        </div>
   175|
   176|        {/* Footer */}
   177|        {(isDone || step === 'failed') && (
   178|          <div className="px-6 pb-6">
   179|            <button
   180|              onClick={handleClose}
   181|              className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-95 ${
   182|                step === 'success'
   183|                  ? 'bg-blue-500 text-white neon-glow'
   184|                  : 'border border-border text-muted-foreground hover:text-foreground'
   185|              }`}
   186|            >
   187|              {step === 'success' ? 'View on Etherscan →' : 'Close & Retry'}
   188|            </button>
   189|          </div>
   190|        )}
   191|      </div>
   192|    </div>
   193|  );
   194|}
   195|
   196|function SimStepRow({ label, status }: { label: string; status: 'pending' | 'active' | 'done' }) {
   197|  return (
   198|    <div className="flex items-center gap-4 py-3">
   199|      <div className="shrink-0">
   200|        {status === 'pending' && (
   201|          <div className="w-5 h-5 rounded-full border-2 border-border" />
   202|        )}
   203|        {status === 'active' && (
   204|          <div className="w-5 h-5 border-2 border-blue-500/30 border-t-blue-400 rounded-full animate-spin" />
   205|        )}
   206|        {status === 'done' && (
   207|          <div className="w-5 h-5 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
   208|            <svg className="w-3 h-3 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
   209|              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
   210|            </svg>
   211|          </div>
   212|        )}
   213|      </div>
   214|      <span
   215|        className={`text-sm font-medium transition-colors ${
   216|          status === 'active'
   217|            ? 'text-foreground'
   218|            : status === 'done'
   219|            ? 'text-muted-foreground line-through'
   220|            : 'text-muted-foreground/50'
   221|        }`}
   222|      >
   223|        {label}
   224|      </span>
   225|    </div>
   226|  );
   227|}
   228|