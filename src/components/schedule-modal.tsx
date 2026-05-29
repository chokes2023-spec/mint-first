     1|'use client';
     2|
     3|import { useState } from 'react';
     4|import type { MintEntry } from '@/lib/types';
     5|
     6|interface ScheduleModalProps {
     7|  onSubmit: (entry: Omit<MintEntry, 'id' | 'status'>) => void;
     8|  onClose: () => void;
     9|}
    10|
    11|type FormData = {
    12|  projectName: string;
    13|  contractAddress: string;
    14|  mintFunction: 'mint' | 'publicMint' | 'safeMint';
    15|  quantity: number;
    16|  maxGas: number;
    17|  scheduledAt: string;
    18|};
    19|
    20|function defaultScheduledAt() {
    21|  // Pre-fill with 1 hour from now in local datetime-local format
    22|  const d = new Date(Date.now() + 60 * 60 * 1000);
    23|  // "YYYY-MM-DDTHH:mm"
    24|  return d.toISOString().slice(0, 16);
    25|}
    26|
    27|const DEFAULT_FORM: FormData = {
    28|  projectName: '',
    29|  contractAddress: '',
    30|  mintFunction: 'publicMint',
    31|  quantity: 1,
    32|  maxGas: 30,
    33|  scheduledAt: defaultScheduledAt(),
    34|};
    35|
    36|export function ScheduleModal({ onSubmit, onClose }: ScheduleModalProps) {
    37|  const [form, setForm] = useState<FormData>(DEFAULT_FORM);
    38|  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
    39|  const [step, setStep] = useState<'form' | 'signing' | 'signed'>('form');
    40|
    41|  const set = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    42|    setForm((prev) => ({ ...prev, [key]: value }));
    43|    setErrors((prev) => ({ ...prev, [key]: undefined }));
    44|  };
    45|
    46|  const pasteAddress = async () => {
    47|    try {
    48|      const text = await navigator.clipboard.readText();
    49|      set('contractAddress', text.trim());
    50|    } catch {
    51|      // clipboard not available in some browsers
    52|    }
    53|  };
    54|
    55|  const validate = (): boolean => {
    56|    const errs: Partial<Record<keyof FormData, string>> = {};
    57|    if (!form.projectName.trim()) errs.projectName = 'Required';
    58|    // contractAddress is optional — auto-filled with a mock address if blank
    59|    if (!form.scheduledAt) errs.scheduledAt = 'Required';
    60|    if (form.quantity < 1 || form.quantity > 5) errs.quantity = '1–5 only';
    61|    if (form.maxGas < 1) errs.maxGas = 'Must be > 0';
    62|    setErrors(errs);
    63|    return Object.keys(errs).length === 0;
    64|  };
    65|
    66|  const parseScheduledAt = (val: string): string => {
    67|    // datetime-local gives "YYYY-MM-DDTHH:mm" — parse safely
    68|    const d = new Date(val);
    69|    if (!isNaN(d.getTime())) return d.toISOString();
    70|    // fallback: schedule 1 hour from now
    71|    return new Date(Date.now() + 60 * 60 * 1000).toISOString();
    72|  };
    73|
    74|  const handleSubmit = () => {
    75|    if (!validate()) return;
    76|    setStep('signing');
    77|    setTimeout(() => setStep('signed'), 1500);
    78|    setTimeout(() => {
    79|      onSubmit({
    80|        projectName: form.projectName.trim(),
    81|        contractAddress: form.contractAddress.trim() || '0x0000000000000000000000000000000000000000',
    82|        mintFunction: form.mintFunction,
    83|        quantity: form.quantity,
    84|        maxGas: form.maxGas,
    85|        scheduledAt: parseScheduledAt(form.scheduledAt),
    86|      });
    87|    }, 3000);
    88|  };
    89|
    90|  return (
    91|    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
    92|      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={step === 'form' ? onClose : undefined} />
    93|
    94|      <div className="relative w-full max-w-lg bg-card border border-border rounded-2xl shadow-2xl overflow-hidden animate-in max-h-[90vh] flex flex-col">
    95|        {/* Header */}
    96|        <div className="flex items-center justify-between px-6 py-5 border-b border-border shrink-0">
    97|          <div>
    98|            <h2 className="font-bold text-lg">Schedule New Mint</h2>
    99|            <p className="text-xs text-muted-foreground mt-0.5">Pre-sign and queue your NFT mint</p>
   100|          </div>
   101|          {step === 'form' && (
   102|            <button
   103|              onClick={onClose}
   104|              className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
   105|            >
   106|              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
   107|                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
   108|              </svg>
   109|            </button>
   110|          )}
   111|        </div>
   112|
   113|        {/* Signing overlay */}
   114|        {step !== 'form' && (
   115|          <div className="flex-1 flex flex-col items-center justify-center py-16 px-6 text-center">
   116|            {step === 'signing' ? (
   117|              <>
   118|                <div className="w-16 h-16 rounded-2xl border border-blue-500/30 bg-blue-500/5 flex items-center justify-center mb-6">
   119|                  <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-400 rounded-full animate-spin" />
   120|                </div>
   121|                <h3 className="font-bold text-xl mb-2">Waiting for Signature</h3>
   122|                <p className="text-muted-foreground text-sm">
   123|                  Confirm the transaction in your wallet...
   124|                </p>
   125|                <div className="mt-6 px-4 py-3 rounded-xl border border-border bg-muted/30 text-xs font-mono text-muted-foreground text-left w-full max-w-xs">
   126|                  <div className="text-blue-400 mb-1">// Pre-sign payload</div>
   127|                  <div>fn: {form.mintFunction}()</div>
   128|                  <div>qty: {form.quantity}</div>
   129|                  <div>maxGas: {form.maxGas} gwei</div>
   130|                </div>
   131|              </>
   132|            ) : (
   133|              <>
   134|                <div className="w-16 h-16 rounded-2xl border border-blue-500/40 bg-blue-500/10 flex items-center justify-center mb-6">
   135|                  <svg className="w-8 h-8 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
   136|                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
   137|                  </svg>
   138|                </div>
   139|                <h3 className="font-bold text-xl mb-2 neon-text">Transaction Pre-signed!</h3>
   140|                <p className="text-muted-foreground text-sm">
   141|                  Adding to your schedule...
   142|                </p>
   143|              </>
   144|            )}
   145|          </div>
   146|        )}
   147|
   148|        {/* Form */}
   149|        {step === 'form' && (
   150|          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
   151|            {/* Project Name */}
   152|            <Field label="Project Name" error={errors.projectName}>
   153|              <input
   154|                type="text"
   155|                value={form.projectName}
   156|                onChange={(e) => set('projectName', e.target.value)}
   157|                placeholder="e.g. Azuki, Pudgy Penguins, DeGods"
   158|                className="input-field"
   159|              />
   160|            </Field>
   161|
   162|            {/* Contract Address */}
   163|            <Field label="Contract Address (optional)" error={errors.contractAddress}>
   164|              <div className="flex gap-2">
   165|                <input
   166|                  type="text"
   167|                  value={form.contractAddress}
   168|                  onChange={(e) => set('contractAddress', e.target.value)}
   169|                  placeholder="0x..."
   170|                  className="input-field flex-1 font-mono text-sm"
   171|                />
   172|                <button
   173|                  onClick={pasteAddress}
   174|                  className="px-3 py-2.5 rounded-xl border border-border bg-muted/30 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-border/80 transition-colors shrink-0"
   175|                >
   176|                  Paste
   177|                </button>
   178|              </div>
   179|            </Field>
   180|
   181|            {/* Mint Function */}
   182|            <Field label="Mint Function">
   183|              <select
   184|                value={form.mintFunction}
   185|                onChange={(e) => set('mintFunction', e.target.value as FormData['mintFunction'])}
   186|                className="input-field"
   187|              >
   188|                <option value="mint">mint()</option>
   189|                <option value="publicMint">publicMint()</option>
   190|                <option value="safeMint">safeMint()</option>
   191|              </select>
   192|            </Field>
   193|
   194|            {/* Quantity + Gas row */}
   195|            <div className="grid grid-cols-2 gap-4">
   196|              <Field label="Quantity (max 5)" error={errors.quantity}>
   197|                <input
   198|                  type="number"
   199|                  min={1}
   200|                  max={5}
   201|                  value={form.quantity}
   202|                  onChange={(e) => set('quantity', parseInt(e.target.value) || 1)}
   203|                  className="input-field"
   204|                />
   205|              </Field>
   206|              <Field label="Max Gas (gwei)" error={errors.maxGas}>
   207|                <input
   208|                  type="number"
   209|                  min={1}
   210|                  value={form.maxGas}
   211|                  onChange={(e) => set('maxGas', parseInt(e.target.value) || 1)}
   212|                  className="input-field"
   213|                />
   214|              </Field>
   215|            </div>
   216|
   217|            {/* Scheduled time */}
   218|            <Field label="Scheduled Date & Time (UTC)" error={errors.scheduledAt}>
   219|              <input
   220|                type="datetime-local"
   221|                value={form.scheduledAt}
   222|                onChange={(e) => set('scheduledAt', e.target.value)}
   223|                className="input-field"
   224|              />
   225|            </Field>
   226|          </div>
   227|        )}
   228|
   229|        {/* Footer */}
   230|        {step === 'form' && (
   231|          <div className="px-6 py-5 border-t border-border shrink-0 flex gap-3">
   232|            <button
   233|              onClick={onClose}
   234|              className="flex-1 px-4 py-3 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-border/80 transition-colors"
   235|            >
   236|              Cancel
   237|            </button>
   238|            <button
   239|              onClick={handleSubmit}
   240|              className="flex-1 px-4 py-3 rounded-xl bg-blue-500 text-white font-bold text-sm neon-glow hover:scale-[1.02] transition-all duration-200 active:scale-95"
   241|            >
   242|              Pre-sign & Schedule
   243|            </button>
   244|          </div>
   245|        )}
   246|      </div>
   247|    </div>
   248|  );
   249|}
   250|
   251|function Field({
   252|  label,
   253|  error,
   254|  children,
   255|}: {
   256|  label: string;
   257|  error?: string;
   258|  children: React.ReactNode;
   259|}) {
   260|  return (
   261|    <div className="flex flex-col gap-1.5">
   262|      <label className="text-sm font-medium text-foreground/80">{label}</label>
   263|      {children}
   264|      {error && <p className="text-xs text-red-400">{error}</p>}
   265|    </div>
   266|  );
   267|}
   268|