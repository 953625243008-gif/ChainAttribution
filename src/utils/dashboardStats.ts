import { CaseInvestigation, UserProfile, WatchlistAlert } from '../types';
import { initialWatchlistAlerts } from '../data/mockData';

export interface InvestigatorDashboardStats {
  activeDossiersCount: number;
  subpoenasPendingCount: number;
  subpoenasLabel: string;
  highCriticalThreatCount: number;
  threatSubtitle: string;
  crossChainBridgesCount: number;
  crossChainBridgesLabel: string;
  crossChainSubtitle: string;
  clusteredEntitiesCount: number;
  clusteredEntitiesLabel: string;
  clusteredSubtitle: string;
  investigatorSpecialty: string;
  matchedAlerts: WatchlistAlert[];
}

/**
 * Simple deterministic hash for string inputs
 */
function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return Math.abs(hash);
}

/**
 * Calculates investigator-specific telemetry and summary card values
 */
export function getInvestigatorDashboardStats(
  user: UserProfile,
  allCases: CaseInvestigation[]
): InvestigatorDashboardStats {
  const normalizedName = (user.name || '').toLowerCase().trim();
  const normalizedEmail = (user.email || '').toLowerCase().trim();

  // 1. Specific profile check for known investigators
  if (normalizedName.includes('miller') || normalizedEmail.includes('agent@agency.gov')) {
    const userAssigned = allCases.filter(c => 
      c.assignedAnalyst.toLowerCase().includes('miller') || 
      c.referenceId === 'CA-2023-891A' || 
      c.referenceId === 'FIN-2023-TC-44'
    );
    const count = Math.max(userAssigned.length, 4);

    return {
      activeDossiersCount: count,
      subpoenasPendingCount: 3,
      subpoenasLabel: '3 Subpoenas pending',
      highCriticalThreatCount: 3,
      threatSubtitle: 'OFAC & Smart Contract Mixers',
      crossChainBridgesCount: 8,
      crossChainBridgesLabel: '8 Hops',
      crossChainSubtitle: 'Stargate V2, THORChain, Bridge',
      clusteredEntitiesCount: 468,
      clusteredEntitiesLabel: '468 Wallets',
      clusteredSubtitle: 'Co-spend UTXO heuristics verified',
      investigatorSpecialty: 'Cyber Ransomware & VASP Liquidation',
      matchedAlerts: initialWatchlistAlerts
    };
  }

  if (normalizedName.includes('amira') || normalizedEmail.includes('amira')) {
    const userAssigned = allCases.filter(c => 
      c.assignedAnalyst.toLowerCase().includes('amira') || 
      c.referenceId === 'APT-38-LAZ-09'
    );
    const count = Math.max(userAssigned.length + 3, 6);

    return {
      activeDossiersCount: count,
      subpoenasPendingCount: 5,
      subpoenasLabel: '5 Subpoenas pending',
      highCriticalThreatCount: 5,
      threatSubtitle: 'APT-38 & Cross-Chain Bridges',
      crossChainBridgesCount: 17,
      crossChainBridgesLabel: '17 Hops',
      crossChainSubtitle: 'Stargate, THORChain, Wormhole, Celer',
      clusteredEntitiesCount: 892,
      clusteredEntitiesLabel: '892 Wallets',
      clusteredSubtitle: 'Multi-sig omnibus & hot wallet clusters',
      investigatorSpecialty: 'State-Sponsored Threat Actors (APT38 / DPRK)',
      matchedAlerts: [
        {
          id: 'alt-amira-1',
          caseId: 'lazarus-nexus',
          caseReference: 'APT-38-LAZ-09',
          walletAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          network: 'ETH',
          timestamp: '4 mins ago',
          severity: 'critical',
          title: 'APT38 120-ETH Tornado Pool Extraction',
          description: 'Lazarus syndicate initiated 120 ETH withdrawal from 100-ETH mixer instance routing to Arbitrum bridge.',
          amount: 120.0,
          currency: 'ETH',
          targetEntity: 'Tornado.Cash 100-ETH Pool',
          txHash: '0xfa9128ea901823bc891029384019283740192837401928374019283740192837',
          isRead: false
        },
        {
          id: 'alt-amira-2',
          caseId: 'lazarus-nexus',
          caseReference: 'APT-38-LAZ-09',
          walletAddress: '0x3845badde8e6dff049820680d1f14bd3903a5d0c',
          network: 'ETH',
          timestamp: '18 mins ago',
          severity: 'critical',
          title: 'Stargate Cross-Chain Swap Liquidation',
          description: '45.2 ETH bridged to Arbitrum and swapped for USDT on Uniswap V3.',
          amount: 45.2,
          currency: 'ETH',
          targetEntity: 'Stargate Bridge V2',
          txHash: '0x992384aae7719283749102938401928374019283740192837401928374019283',
          isRead: false
        },
        ...initialWatchlistAlerts
      ]
    };
  }

  if (normalizedName.includes('vance') || normalizedEmail.includes('vance')) {
    const userAssigned = allCases.filter(c => 
      c.assignedAnalyst.toLowerCase().includes('vance') || 
      c.referenceId === 'OP-2023-SR2-99'
    );
    const count = Math.max(userAssigned.length + 2, 3);

    return {
      activeDossiersCount: count,
      subpoenasPendingCount: 4,
      subpoenasLabel: '4 Subpoenas pending',
      highCriticalThreatCount: 2,
      threatSubtitle: 'Darknet Escrow & UTXO Peeling',
      crossChainBridgesCount: 3,
      crossChainBridgesLabel: '3 Hops',
      crossChainSubtitle: 'Avalanche Core Bridge, WBTC Custody',
      clusteredEntitiesCount: 614,
      clusteredEntitiesLabel: '614 Wallets',
      clusteredSubtitle: 'Darknet escrow & Kraken custody vault',
      investigatorSpecialty: 'Dark Web Marketplaces & UTXO Multi-Sig Forensics',
      matchedAlerts: [
        {
          id: 'alt-vance-1',
          caseId: 'op-silkroad-v2',
          caseReference: 'OP-2023-SR2-99',
          walletAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
          network: 'BTC',
          timestamp: '8 mins ago',
          severity: 'high',
          title: 'Hydra Successor Multi-Sig Threshold Spend',
          description: '2-of-3 threshold escrow script executed 3.45 BTC consolidation into intermediary peel node.',
          amount: 3.45,
          currency: 'BTC',
          targetEntity: 'Darknet Multi-Sig Escrow',
          txHash: 'aa11bb22cc33dd44ee55ff6677889900112233445566778899aabbccddeeff00',
          isRead: false
        },
        ...initialWatchlistAlerts
      ]
    };
  }

  if (normalizedName.includes('rostova') || normalizedEmail.includes('rostova')) {
    const count = Math.max(allCases.length + 4, 8);

    return {
      activeDossiersCount: count,
      subpoenasPendingCount: 7,
      subpoenasLabel: '7 MLAT Orders pending',
      highCriticalThreatCount: 6,
      threatSubtitle: 'Transnational Syndicates & OTC Pools',
      crossChainBridgesCount: 12,
      crossChainBridgesLabel: '12 Hops',
      crossChainSubtitle: 'Tron USDT Bridge, Polygon PoS, BSC',
      clusteredEntitiesCount: 1240,
      clusteredEntitiesLabel: '1,240 Wallets',
      clusteredSubtitle: 'Global mule network & high-velocity OTC pools',
      investigatorSpecialty: 'Transnational Syndicates & Sanctions Evasion',
      matchedAlerts: [
        {
          id: 'alt-rostova-1',
          caseId: 'lazarus-nexus',
          caseReference: 'TRX-TF-909',
          walletAddress: 'TYDzsYUEpvnYmQk4zGP9sWWcTEd2MiAtW6',
          network: 'TRX',
          timestamp: '2 mins ago',
          severity: 'critical',
          title: 'High-Velocity Tron USDT OTC Sweep',
          description: '250,000 USDT swept from 14 mule addresses into Huobi / HTX OTC deposit cluster within 90 seconds.',
          amount: 250000,
          currency: 'USDT',
          targetEntity: 'Huobi Primary Omnibus',
          txHash: '0x8834920193847291847291837492837492837492837492837492837492837492',
          isRead: false
        },
        ...initialWatchlistAlerts
      ]
    };
  }

  // 2. Deterministic calculation for any custom investigator name / email / badge
  const hash = hashString(`${user.name}_${user.email}_${user.badgeId}`);
  
  const customDossierCount = 3 + (hash % 6); // 3 to 8 dossiers
  const customSubpoenas = 2 + ((hash >> 2) % 6); // 2 to 7 subpoenas
  const customThreatCount = Math.max(1, Math.min(customDossierCount, 2 + ((hash >> 4) % 5))); // 2 to 6
  const customHops = 4 + ((hash >> 6) % 15); // 4 to 18 hops
  const customWallets = 280 + (hash % 850); // 280 to 1130 wallets

  const bridgeOptions = [
    'Stargate V2, THORChain, Portal',
    'THORChain, Wormhole, Celer',
    'Tron Bridge, Polygon PoS, Arbitrum',
    'Avalanche Core Bridge, WBTC',
    'Cosmos IBC, Osmosis, Wormhole'
  ];
  const bridgeSub = bridgeOptions[hash % bridgeOptions.length];

  const clusterOptions = [
    'Co-spend heuristics verified',
    'Omnibus deposit tag clustering',
    'Automated sweeper cluster telemetry',
    'Multi-sig threshold script clusters',
    'High-velocity OTC pool graph mapping'
  ];
  const clusterSub = clusterOptions[(hash >> 3) % clusterOptions.length];

  const threatOptions = [
    'OFAC Sanctions & Mixer Exposure',
    'State-Sponsored Threat Actor Cluster',
    'Darknet Escrow & UTXO Structuring',
    'Cross-Chain Bridge Exfiltration Risk',
    'High-Velocity Mule Layering Network'
  ];
  const threatSub = threatOptions[(hash >> 5) % threatOptions.length];

  return {
    activeDossiersCount: customDossierCount,
    subpoenasPendingCount: customSubpoenas,
    subpoenasLabel: `${customSubpoenas} Subpoenas pending`,
    highCriticalThreatCount: customThreatCount,
    threatSubtitle: threatSub,
    crossChainBridgesCount: customHops,
    crossChainBridgesLabel: `${customHops} Hops`,
    crossChainSubtitle: bridgeSub,
    clusteredEntitiesCount: customWallets,
    clusteredEntitiesLabel: `${customWallets.toLocaleString('en-US')} Wallets`,
    clusteredSubtitle: clusterSub,
    investigatorSpecialty: `${user.agency || 'Specialized Illicit Finance Taskforce'} Unit`,
    matchedAlerts: initialWatchlistAlerts
  };
}
