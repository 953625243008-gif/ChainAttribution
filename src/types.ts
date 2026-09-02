export type ScreenView = 'login' | 'dashboard' | 'new-investigation' | 'wallet-trace' | 'cases' | 'reports' | 'tools' | 'settings';

export type PriorityLevel = 'low' | 'medium' | 'high' | 'critical';
export type CaseStatus = 'Triage' | 'In Progress' | 'Under Review' | 'Subpoena Issued' | 'Asset Frozen' | 'Complete' | 'Flagged' | 'Archived';
export type ConfidenceLevel = 'High' | 'Med' | 'Low';
export type BlockchainNetwork = 'BTC' | 'ETH' | 'SOL' | 'TRX' | 'BSC' | 'MATIC' | 'ARB' | 'AVAX';

export interface LaunderingPattern {
  id: string;
  type: 'peel-chain' | 'mixer-layering' | 'cross-chain-bridge' | 'fan-out' | 'exchange-hopping' | 'smurfing';
  name: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  confidence: number;
  description: string;
  involvedNodeIds: string[];
  involvedTxHashes?: string[];
  timestamp?: string;
}

export interface CrossChainHop {
  id: string;
  fromNetwork: BlockchainNetwork;
  toNetwork: BlockchainNetwork;
  bridgeProtocol: string;
  sourceAddress: string;
  destinationAddress: string;
  amountIn: number;
  tokenIn: string;
  amountOut: number;
  tokenOut: string;
  sourceTxHash: string;
  destinationTxHash: string;
  timestamp: string;
  status: 'Completed' | 'Pending' | 'Flagged';
  fee: number;
}

export interface WalletCluster {
  clusterId: string;
  entityName: string;
  entityCategory: 'exchange' | 'mixer' | 'bridge' | 'darknet' | 'illicit-entity' | 'merchant' | 'individual';
  memberCount: number;
  totalVolumeUSD: number;
  commonHeuristic: string;
  confidence: number;
  sampleAddresses: string[];
  depositTags?: string[];
}

export interface RiskFactor {
  category: string;
  weight: number;
  score: number;
  details: string;
  flagged: boolean;
}

export interface RiskBreakdown {
  overallScore: number;
  riskTier: 'critical' | 'high' | 'medium' | 'low' | 'clean';
  factors: RiskFactor[];
  ofacStatus: boolean;
  mixerExposurePct: number;
  darknetExposurePct: number;
  bridgeExposurePct: number;
  velocityPerHour: number;
  sanctionMatches?: string[];
}

export interface AttributionEvidenceItem {
  id: string;
  type: 'co_spend' | 'sweep_signature' | 'deposit_memo' | 'timing_correlation' | 'cluster_geometry' | 'hot_wallet_consolidation';
  title: string;
  detail: string;
  txHash?: string;
  confidencePct: number;
}

export interface AttributionEvidence {
  vaspName: string;
  vaspType: string;
  confidenceScore: number;
  confidenceLevel: ConfidenceLevel;
  reasoning: string;
  clusterSize: number;
  destinationWalletTag: string;
  subpoenaJurisdiction: string;
  complianceEmail: string;
  heuristicsUsed: string[];
  evidenceItems: AttributionEvidenceItem[];
}

export interface TransferHop {
  id: string;
  time: string;
  timestamp: number;
  fromAddress: string;
  toAddress: string;
  displayAddress: string;
  amount: number;
  currency: string;
  fromNetwork?: BlockchainNetwork;
  toNetwork?: BlockchainNetwork;
  isMixer?: boolean;
  isVASP?: boolean;
  isBridge?: boolean;
  bridgeProtocol?: string;
  vaspName?: string;
  txHash?: string;
  fee?: number;
  riskScore: number;
  notes?: string;
  patternType?: LaunderingPattern['type'];
}

export interface GraphNode {
  id: string;
  label: string;
  address: string;
  network?: BlockchainNetwork;
  type: 'root' | 'intermediary' | 'mixer' | 'vasp' | 'shell' | 'bridge' | 'cluster';
  entityName?: string;
  balance: string;
  riskLevel: 'critical' | 'high' | 'medium' | 'low' | 'clean';
  riskScore?: number;
  x: number;
  y: number;
  tags?: string[];
  txCount: number;
  firstSeen: string;
  lastSeen: string;
  isSanctioned?: boolean;
  clusterId?: string;
  clusterSize?: number;
  bridgeDetails?: {
    protocol: string;
    targetChain: BlockchainNetwork;
    txHash: string;
  };
}

export interface GraphLink {
  source: string;
  target: string;
  amount: number;
  currency: string;
  txHash: string;
  time: string;
  isHighlighted?: boolean;
  isBridge?: boolean;
  bridgeProtocol?: string;
  patternType?: LaunderingPattern['type'];
}

export interface CaseNote {
  id: string;
  authorName: string;
  authorBadge: string;
  timestamp: string;
  content: string;
  type: 'note' | 'status_change' | 'evidence_added' | 'subpoena_issued';
}

export interface OffChainEvidence {
  id: string;
  name: string;
  size: string;
  type: string;
  uploadDate: string;
  uploadedBy: string;
  fileCategory: 'warrant' | 'subpoena' | 'kyc_log' | 'bank_record' | 'forensic_pdf' | 'other';
  notes?: string;
}

export interface WatchlistAlert {
  id: string;
  caseId?: string;
  caseReference?: string;
  walletAddress: string;
  network: BlockchainNetwork;
  timestamp: string;
  severity: 'critical' | 'high' | 'medium' | 'info';
  title: string;
  description: string;
  amount?: number;
  currency?: string;
  targetEntity?: string;
  txHash?: string;
  isRead: boolean;
}

export interface CaseInvestigation {
  id: string;
  referenceId: string;
  caseName: string;
  targetAddress: string;
  network: BlockchainNetwork;
  status: CaseStatus;
  confidence: ConfidenceLevel;
  confidenceScore: number;
  priority: PriorityLevel;
  assignedAnalyst: string;
  createdAt: string;
  lastUpdated: string;
  notes: string;
  tags: string[];
  attribution: AttributionEvidence;
  riskBreakdown?: RiskBreakdown;
  launderingPatterns?: LaunderingPattern[];
  crossChainHops?: CrossChainHop[];
  clusters?: WalletCluster[];
  timelineNotes?: CaseNote[];
  hops: TransferHop[];
  nodes: GraphNode[];
  links: GraphLink[];
  attachments?: OffChainEvidence[];
}

export interface UserProfile {
  name: string;
  email: string;
  badgeId: string;
  agency: string;
  clearanceLevel: string;
  avatarUrl?: string;
}

