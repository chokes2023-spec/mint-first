     1|import type { ReactNode } from 'react';
     2|import { Providers } from '@/components/providers';
     3|import './globals.css';
     4|
     5|export default function RootLayout({ children }: { children: ReactNode }) {
     6|	return (
     7|		<html lang="en">
     8|			<body>
     9|				<Providers>
    10|					<div className="min-h-screen bg-background text-foreground">{children}</div>
    11|				</Providers>
    12|			</body>
    13|		</html>
    14|	);
    15|}
    16|