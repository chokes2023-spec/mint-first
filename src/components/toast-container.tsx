     1|'use client';
     2|
     3|import { useEffect, useState } from 'react';
     4|import type { Toast } from '@/lib/types';
     5|
     6|interface ToastItemProps {
     7|  toast: Toast;
     8|  onRemove: (id: string) => void;
     9|}
    10|
    11|function ToastItem({ toast, onRemove }: ToastItemProps) {
    12|  const [visible, setVisible] = useState(false);
    13|
    14|  useEffect(() => {
    15|    const t = setTimeout(() => setVisible(true), 10);
    16|    return () => clearTimeout(t);
    17|  }, []);
    18|
    19|  const icons = {
    20|    success: (
    21|      <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    22|        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    23|      </svg>
    24|    ),
    25|    error: (
    26|      <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    27|        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    28|      </svg>
    29|    ),
    30|    info: (
    31|      <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    32|        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    33|      </svg>
    34|    ),
    35|  };
    36|
    37|  const styles = {
    38|    success: 'border-blue-500/40 bg-blue-500/10 text-blue-400',
    39|    error: 'border-red-500/40 bg-red-500/10 text-red-400',
    40|    info: 'border-purple-500/40 bg-purple-500/10 text-purple-400',
    41|  };
    42|
    43|  return (
    44|    <div
    45|      className={`flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-sm text-sm font-medium
    46|        transition-all duration-300 cursor-pointer max-w-sm
    47|        ${styles[toast.type]}
    48|        ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
    49|      onClick={() => onRemove(toast.id)}
    50|    >
    51|      {icons[toast.type]}
    52|      <span>{toast.message}</span>
    53|    </div>
    54|  );
    55|}
    56|
    57|interface ToastContainerProps {
    58|  toasts: Toast[];
    59|  onRemove: (id: string) => void;
    60|}
    61|
    62|export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
    63|  return (
    64|    <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
    65|      {toasts.map((toast) => (
    66|        <div key={toast.id} className="pointer-events-auto">
    67|          <ToastItem toast={toast} onRemove={onRemove} />
    68|        </div>
    69|      ))}
    70|    </div>
    71|  );
    72|}
    73|