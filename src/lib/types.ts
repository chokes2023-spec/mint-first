     1|export type MintStatus = 'scheduled' | 'live' | 'success' | 'failed';
     2|
     3|export interface MintEntry {
     4|  id: string;
     5|  projectName: string;
     6|  contractAddress: string;
     7|  mintFunction: 'mint' | 'publicMint' | 'safeMint';
     8|  quantity: number;
     9|  maxGas: number;
    10|  scheduledAt: string;
    11|  status: MintStatus;
    12|  txHash?: string;
    13|}
    14|
    15|export interface Toast {
    16|  id: string;
    17|  message: string;
    18|  type: 'success' | 'error' | 'info';
    19|}
    20|