     1|'use client';
     2|
     3|interface LandingPageProps {
     4|  onConnect: () => void;
     5|}
     6|
     7|export function LandingPage({ onConnect }: LandingPageProps) {
     8|  return (
     9|    <div className="min-h-screen grid-bg flex flex-col">
    10|      {/* Nav */}
    11|      <nav className="flex items-center justify-between px-6 py-5 border-b border-border/50">
    12|        <div className="flex items-center gap-2">
    13|          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
    14|            <svg className="w-4 h-4 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    15|              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    16|            </svg>
    17|          </div>
    18|          <span className="font-bold text-lg tracking-tight">Mint First</span>
    19|        </div>
    20|        <button
    21|          onClick={onConnect}
    22|          className="px-4 py-2 rounded-lg border border-border text-sm font-medium text-muted-foreground hover:border-blue-500/40 hover:text-foreground transition-all duration-200"
    23|        >
    24|          Connect Wallet
    25|        </button>
    26|      </nav>
    27|
    28|      {/* Hero */}
    29|      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center py-20">
    30|        {/* Badge */}
    31|        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-xs font-semibold mb-8 tracking-wider uppercase">
    32|          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
    33|          Ethereum Mainnet · Live
    34|        </div>
    35|
    36|        <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-6 leading-none">
    37|          Never Miss a{' '}
    38|          <span className="neon-text">Mint</span>{' '}
    39|          Again
    40|        </h1>
    41|
    42|        <p className="text-xl sm:text-2xl text-muted-foreground max-w-xl mb-12 leading-relaxed">
    43|          Schedule your NFT mints.{' '}
    44|          <span className="text-foreground font-medium">Sleep.</span>{' '}
    45|          We execute.
    46|        </p>
    47|
    48|        <button
    49|          onClick={onConnect}
    50|          className="group relative px-8 py-4 rounded-xl bg-blue-500 text-white font-bold text-lg neon-glow hover:scale-105 transition-all duration-200 active:scale-95"
    51|        >
    52|          <span className="relative z-10 flex items-center gap-2">
    53|            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    54|              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    55|              <path strokeLinecap="round" strokeLinejoin="round" d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
    56|            </svg>
    57|            Connect Wallet to Start
    58|          </span>
    59|        </button>
    60|
    61|        <p className="mt-4 text-xs text-muted-foreground">
    62|          Supports MetaMask, Rainbow, Trust Wallet, Argent, Zerion & 10 more
    63|        </p>
    64|
    65|        {/* 3-step explainer */}
    66|        <div className="mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl w-full">
    67|          {[
    68|            {
    69|              step: '01',
    70|              icon: (
    71|                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    72|                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    73|                </svg>
    74|              ),
    75|              title: 'Schedule',
    76|              desc: 'Set the contract, quantity, gas limit, and exact mint time in UTC.',
    77|            },
    78|            {
    79|              step: '02',
    80|              icon: (
    81|                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    82|                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
    83|                </svg>
    84|              ),
    85|              title: 'Pre-sign',
    86|              desc: 'Sign the transaction once. We hold it securely until mint goes live.',
    87|            },
    88|            {
    89|              step: '03',
    90|              icon: (
    91|                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    92|                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    93|                </svg>
    94|              ),
    95|              title: 'Auto-mint',
    96|              desc: 'Mint First monitors the contract and broadcasts the moment it goes live.',
    97|            },
    98|          ].map((item) => (
    99|            <div
   100|              key={item.step}
   101|              className="relative p-6 rounded-2xl border border-border bg-card card-hover text-left"
   102|            >
   103|              <div className="absolute top-4 right-4 text-xs font-mono text-muted-foreground/40 font-bold">
   104|                {item.step}
   105|              </div>
   106|              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
   107|                {item.icon}
   108|              </div>
   109|              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
   110|              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
   111|            </div>
   112|          ))}
   113|        </div>
   114|
   115|        {/* Stats row */}
   116|        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-center">
   117|          {[
   118|            { value: '12,400+', label: 'Mints Executed' },
   119|            { value: '99.2%', label: 'Success Rate' },
   120|            { value: '<50ms', label: 'Avg Broadcast Time' },
   121|            { value: '$0', label: 'Platform Fee' },
   122|          ].map((stat) => (
   123|            <div key={stat.label}>
   124|              <div className="text-2xl font-black neon-text">{stat.value}</div>
   125|              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
   126|            </div>
   127|          ))}
   128|        </div>
   129|      </main>
   130|
   131|      {/* Footer */}
   132|      <footer className="border-t border-border/50 px-6 py-4 flex items-center justify-between text-xs text-muted-foreground">
   133|        <span>© 2025 Mint First · Built on Ethereum</span>
   134|        <div className="flex items-center gap-1">
   135|          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
   136|          <span>All systems operational</span>
   137|        </div>
   138|      </footer>
   139|    </div>
   140|  );
   141|}
   142|