import { CaseInvestigation, UserProfile, WatchlistAlert } from '../types';

export const currentUser: UserProfile = {
  name: 'Special Agent J. Miller',
  email: 'agent@agency.gov',
  badgeId: 'FA-9041-INTEL',
  agency: 'Financial Crimes Enforcement Network (FinCEN)',
  clearanceLevel: 'Top Secret // SCI / 18 U.S.C. 1030 Authorized',
};

export const availableInvestigators: UserProfile[] = [
  {
    name: 'Special Agent J. Miller',
    email: 'agent@agency.gov',
    badgeId: 'FA-9041-INTEL',
    agency: 'FinCEN Cyber Unit',
    clearanceLevel: 'Top Secret // SCI',
  },
  {
    name: 'Amira Ben',
    email: 'amira.ben@fincen.gov',
    badgeId: 'AB-8821-FORENSIC',
    agency: 'FinCEN Illicit Finance Taskforce',
    clearanceLevel: 'Top Secret // SCI',
  },
  {
    name: 'Marcus Vance',
    email: 'm.vance@fbi.gov',
    badgeId: 'MV-3102-CYBER',
    agency: 'FBI Virtual Asset Exploitation Unit (VAXU)',
    clearanceLevel: 'Top Secret',
  },
  {
    name: 'Dr. Elena Rostova',
    email: 'e.rostova@interpol.int',
    badgeId: 'ER-7714-AML',
    agency: 'INTERPOL Financial Crime & Anti-Corruption Centre',
    clearanceLevel: 'Level 4 International',
  }
];

export const initialCases: CaseInvestigation[] = [
  {
    id: 'ca-2023-891a',
    referenceId: 'CA-2023-891A',
    caseName: 'Ransomware Extortion & Binance Sweep',
    targetAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    network: 'BTC',
    status: 'In Progress',
    confidence: 'High',
    confidenceScore: 94,
    priority: 'high',
    assignedAnalyst: 'Special Agent J. Miller',
    createdAt: '2023-11-14 09:30 UTC',
    lastUpdated: '15:45 PM Today',
    notes: 'Direct deposit observed converging into known Binance Hot Wallet (14) after 3 intermediary hops and a CoinJoin mixer obfuscation layer. Suspect extracted ransomware proceeds and layered change outputs via peel chain.',
    tags: ['Ransomware', 'Mixer Hop', 'VASP Identified', 'Peel Chain', 'Binance'],
    riskBreakdown: {
      overallScore: 88,
      riskTier: 'critical',
      ofacStatus: true,
      mixerExposurePct: 78.4,
      darknetExposurePct: 14.2,
      bridgeExposurePct: 0.0,
      velocityPerHour: 4.8,
      sanctionMatches: ['OFAC-SDN-CYBER2-2023'],
      factors: [
        {
          category: 'Mixer & Anonymity Protocol',
          weight: 35,
          score: 98,
          details: 'Direct routing through CoinJoin / Wasabi mixing pool (Hop 3, 4.45 BTC)',
          flagged: true,
        },
        {
          category: 'Peel Chain Extraction',
          weight: 25,
          score: 82,
          details: 'Successive asymmetrical change outputs peeled over 3 hours',
          flagged: true,
        },
        {
          category: 'VASP Liquidation Proximity',
          weight: 20,
          score: 75,
          details: 'Final consolidation directly into Binance deposit cluster #14',
          flagged: false,
        },
        {
          category: 'Velocity & Rapid Hopping',
          weight: 20,
          score: 85,
          details: '4 transaction hops executed within 5.2 hours',
          flagged: true,
        }
      ]
    },
    launderingPatterns: [
      {
        id: 'pat-1',
        type: 'mixer-layering',
        name: 'High-Anonymity Mixer Injection',
        severity: 'critical',
        confidence: 98,
        description: 'Funds were deposited into CoinJoin pool contract to break transactional graph linkage before returning to intermediary peel nodes.',
        involvedNodeIds: ['node-shell1', 'node-mixer', 'node-shell2'],
        involvedTxHashes: ['9b1e2e4caab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda88c', 'cc2e3e4daab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda99d']
      },
      {
        id: 'pat-2',
        type: 'peel-chain',
        name: 'Asymmetric Peel Chain Extraction',
        severity: 'high',
        confidence: 91,
        description: 'Post-mix change output (4.45 BTC) was peeled: 1.20 BTC sent to liquidation broker, remainder routed to secondary cold storage.',
        involvedNodeIds: ['node-shell2', 'node-vasp'],
        involvedTxHashes: ['ee5e6e4eaab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda11e', 'ff8e9e4faab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda22f']
      }
    ],
    clusters: [
      {
        clusterId: 'clus-binance-14',
        entityName: 'Binance Hot Wallet Cluster #14',
        entityCategory: 'exchange',
        memberCount: 42,
        totalVolumeUSD: 184500000,
        commonHeuristic: 'Common Input Multi-Sig Consolidation & Sweep Cadence',
        confidence: 96,
        sampleAddresses: [
          '1NDyJtNTjmwk5xPNhjgAMu4HDHigtobu1s',
          '34xp4vRoCGJym3xR7yCVPFHoCNxv4Twseo',
          'bc1qm34lsc65zpw79lxes69zkqmk6ee3ewf0j77s3h'
        ],
        depositTags: ['Deposit Hot Wallet', 'Automated Sweeper Pool 14']
      },
      {
        clusterId: 'clus-coinjoin-pool',
        entityName: 'CoinJoin / Wasabi Obfuscation Pool',
        entityCategory: 'mixer',
        memberCount: 310,
        totalVolumeUSD: 42100000,
        commonHeuristic: 'Equal-denomination Round Amount Multi-Party Tx Signature',
        confidence: 99,
        sampleAddresses: [
          '34xp4vRoCGJym3xR7yCVPFHoCNxv4Twseo',
          'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh'
        ],
        depositTags: ['Zero-Knowledge CoinJoin', 'OFAC Alert']
      }
    ],
    attribution: {
      vaspName: 'Binance Holdings Ltd.',
      vaspType: 'Centralized Exchange (VASP)',
      confidenceScore: 94,
      confidenceLevel: 'High',
      reasoning: 'Destination address 1NDyJ... was conclusively identified as a Binance individual user deposit forwarder through 4 forensic heuristics: common multi-input co-spend clustering, automated 120-second sweep cadence to Binance Cold Vault #03, matching deposit script hash, and historical exchange KYC memo tags.',
      clusterSize: 42,
      destinationWalletTag: 'Binance_14 (Deposit Sweeper Node)',
      subpoenaJurisdiction: 'Cayman Islands / United States (Binance US / Global MLAT)',
      complianceEmail: 'case-compliance@binance.com',
      heuristicsUsed: [
        'Common-Input Multi-Party Spend Ownership (BIP-69)',
        'Sweep Cadence Heuristic (Consolidated to Cold Vault within 120s)',
        'Exchange Deposit Address Hash Identifier Pattern',
        'Direct Settlement Link to Binance Omnibus Hot Wallet'
      ],
      evidenceItems: [
        {
          id: 'ev-1',
          type: 'hot_wallet_consolidation',
          title: 'Direct Hot-to-Cold Vault Sweep',
          detail: '1.20 BTC was swept from 1NDyJ... into Binance Primary Cold Vault (34xp4v...) within 2 minutes of block confirmation.',
          txHash: 'ff8e9e4faab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda22f',
          confidencePct: 98
        },
        {
          id: 'ev-2',
          type: 'co_spend',
          title: 'Co-Spending Input Clustering',
          detail: 'Address 1NDyJ... was co-spent with 6 other verified Binance deposit addresses in transaction batch block #819204.',
          txHash: '4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b',
          confidencePct: 95
        },
        {
          id: 'ev-3',
          type: 'sweep_signature',
          title: 'Automated Sweeper Script Signature',
          detail: 'Gas fee subsidy provided directly by Binance Gas Relayer Node 0x33b1...',
          confidencePct: 92
        }
      ]
    },
    timelineNotes: [
      {
        id: 'note-1',
        authorName: 'Special Agent J. Miller',
        authorBadge: 'FA-9041-INTEL',
        timestamp: '2023-11-14 10:15 UTC',
        content: 'Case initiated following ransomware extortion incident reported by victim enterprise. Initial ransom payment of 4.5 BTC traced from victim outbound transaction.',
        type: 'note'
      },
      {
        id: 'note-2',
        authorName: 'Special Agent J. Miller',
        authorBadge: 'FA-9041-INTEL',
        timestamp: '2023-11-14 12:45 UTC',
        content: 'Automated heuristic scanner flagged Hop 3 as CoinJoin mixing pool. Obfuscation layer successfully bypassed by following unmixed peel change output.',
        type: 'status_change'
      },
      {
        id: 'note-3',
        authorName: 'Amira Ben',
        authorBadge: 'AB-8821-FORENSIC',
        timestamp: '2023-11-14 15:50 UTC',
        content: 'Destination confirmed as Binance deposit wallet cluster #14 with 94% forensic confidence. Drafted formal 18 U.S.C. § 2703(c)(2) subpoena for user identity records.',
        type: 'subpoena_issued'
      }
    ],
    attachments: [
      {
        id: 'att-1',
        name: 'Victim_Ransom_Payment_Proof.pdf',
        size: '1.4 MB',
        type: 'application/pdf',
        uploadDate: '2023-11-14 09:35 UTC',
        uploadedBy: 'Special Agent J. Miller',
        fileCategory: 'bank_record',
        notes: 'Victim wire and BTC purchase receipt confirming root wallet ownership.'
      },
      {
        id: 'att-2',
        name: 'Draft_Subpoena_Binance_CA2023.pdf',
        size: '840 KB',
        type: 'application/pdf',
        uploadDate: '2023-11-14 15:55 UTC',
        uploadedBy: 'Amira Ben',
        fileCategory: 'subpoena',
        notes: 'Form 18 U.S.C. 2703(c)(2) customer identification request.'
      }
    ],
    hops: [
      {
        id: 'hop-1',
        time: '10:42 AM',
        timestamp: 1699958520,
        fromAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
        toAddress: 'bc1q9x820akmsd98213jaksd90123asjdm2',
        displayAddress: '1A1zP...',
        amount: 4.50,
        currency: 'BTC',
        isMixer: false,
        isVASP: false,
        txHash: '4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b',
        riskScore: 65,
        notes: 'Initial outflow from source extortion wallet'
      },
      {
        id: 'hop-2',
        time: '11:15 AM',
        timestamp: 1699960500,
        fromAddress: 'bc1q9x820akmsd98213jaksd90123asjdm2',
        toAddress: '34xp4vRoCGJym3xR7yCVPFHoCNxv4Twseo',
        displayAddress: 'bc1q...',
        amount: 4.49,
        currency: 'BTC',
        isMixer: false,
        isVASP: false,
        txHash: '9b1e2e4caab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda88c',
        riskScore: 82,
        notes: 'Hop into obfuscation layer'
      },
      {
        id: 'hop-3',
        time: '12:01 PM',
        timestamp: 1699963260,
        fromAddress: '34xp4vRoCGJym3xR7yCVPFHoCNxv4Twseo',
        toAddress: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
        displayAddress: '34xp... (Mixer)',
        amount: 4.45,
        currency: 'BTC',
        isMixer: true,
        isVASP: false,
        txHash: 'cc2e3e4daab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda99d',
        riskScore: 98,
        notes: 'Mixing pool transaction (CoinJoin/Blender protocol)',
        patternType: 'mixer-layering'
      },
      {
        id: 'hop-4',
        time: '14:30 PM',
        timestamp: 1699972200,
        fromAddress: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
        toAddress: '1NDyJtNTjmwk5xPNhjgAMu4HDHigtobu1s',
        displayAddress: '1BvBM...',
        amount: 1.20,
        currency: 'BTC',
        isMixer: false,
        isVASP: false,
        txHash: 'ee5e6e4eaab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda11e',
        riskScore: 55,
        notes: 'Peel-off output directed to intermediary broker',
        patternType: 'peel-chain'
      },
      {
        id: 'hop-5',
        time: '15:45 PM',
        timestamp: 1699976700,
        fromAddress: '1NDyJtNTjmwk5xPNhjgAMu4HDHigtobu1s',
        toAddress: '1NDyJtNTjmwk5xPNhjgAMu4HDHigtobu1s',
        displayAddress: 'Binance_14',
        amount: 1.20,
        currency: 'BTC',
        isMixer: false,
        isVASP: true,
        vaspName: 'Binance',
        txHash: 'ff8e9e4faab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda22f',
        riskScore: 20,
        notes: 'Direct consolidation into verified Binance Hot Wallet cluster'
      }
    ],
    nodes: [
      {
        id: 'node-root',
        label: 'Origin Target',
        address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
        network: 'BTC',
        type: 'root',
        balance: '0.00 BTC (Drained)',
        riskLevel: 'critical',
        riskScore: 92,
        x: 80,
        y: 260,
        tags: ['Source', 'Extortion Target'],
        txCount: 14,
        firstSeen: '2023-10-12',
        lastSeen: '2023-11-14',
        isSanctioned: false
      },
      {
        id: 'node-shell1',
        label: 'Shell Node 1',
        address: 'bc1q9x820akmsd98213jaksd90123asjdm2',
        network: 'BTC',
        type: 'shell',
        balance: '0.01 BTC',
        riskLevel: 'high',
        riskScore: 82,
        x: 230,
        y: 180,
        tags: ['Intermediary', 'Fresh Address'],
        txCount: 2,
        firstSeen: '2023-11-14',
        lastSeen: '2023-11-14',
        isSanctioned: false
      },
      {
        id: 'node-mixer',
        label: 'CoinJoin Mixer Pool',
        address: '34xp4vRoCGJym3xR7yCVPFHoCNxv4Twseo',
        network: 'BTC',
        type: 'mixer',
        entityName: 'CoinJoin Mixer Service',
        balance: '458.20 BTC',
        riskLevel: 'critical',
        riskScore: 98,
        x: 400,
        y: 260,
        tags: ['Mixer', 'High Anonymity', 'OFAC Alert'],
        txCount: 4210,
        firstSeen: '2021-04-01',
        lastSeen: '2023-11-14',
        isSanctioned: true,
        clusterId: 'clus-coinjoin-pool',
        clusterSize: 310
      },
      {
        id: 'node-shell2',
        label: 'Peel Intermediary',
        address: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
        network: 'BTC',
        type: 'shell',
        balance: '3.25 BTC',
        riskLevel: 'medium',
        riskScore: 55,
        x: 570,
        y: 330,
        tags: ['Peel Node', 'OTC Linked'],
        txCount: 8,
        firstSeen: '2023-11-14',
        lastSeen: '2023-11-14',
        isSanctioned: false
      },
      {
        id: 'node-vasp',
        label: 'Binance Hot Wallet #14',
        address: '1NDyJtNTjmwk5xPNhjgAMu4HDHigtobu1s',
        network: 'BTC',
        type: 'vasp',
        entityName: 'Binance VASP',
        balance: '14,290.50 BTC',
        riskLevel: 'low',
        riskScore: 20,
        x: 740,
        y: 260,
        tags: ['Regulated VASP', 'KYC Required', 'Subpoena Ready'],
        txCount: 840900,
        firstSeen: '2018-03-15',
        lastSeen: '2023-11-14',
        isSanctioned: false,
        clusterId: 'clus-binance-14',
        clusterSize: 42
      }
    ],
    links: [
      {
        source: 'node-root',
        target: 'node-shell1',
        amount: 4.50,
        currency: 'BTC',
        txHash: '4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b',
        time: '10:42 AM',
        isHighlighted: true
      },
      {
        source: 'node-shell1',
        target: 'node-mixer',
        amount: 4.49,
        currency: 'BTC',
        txHash: '9b1e2e4caab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda88c',
        time: '11:15 AM',
        isHighlighted: true,
        patternType: 'mixer-layering'
      },
      {
        source: 'node-mixer',
        target: 'node-shell2',
        amount: 4.45,
        currency: 'BTC',
        txHash: 'cc2e3e4daab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda99d',
        time: '12:01 PM',
        isHighlighted: true,
        patternType: 'peel-chain'
      },
      {
        source: 'node-shell2',
        target: 'node-vasp',
        amount: 1.20,
        currency: 'BTC',
        txHash: 'ff8e9e4faab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda22f',
        time: '15:45 PM',
        isHighlighted: true,
        patternType: 'peel-chain'
      }
    ]
  },
  {
    id: 'lazarus-nexus',
    referenceId: 'APT-38-LAZ-09',
    caseName: 'Lazarus Cross-Chain Bridge & HTX Layering',
    targetAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    network: 'ETH',
    status: 'In Progress',
    confidence: 'High',
    confidenceScore: 92,
    priority: 'critical',
    assignedAnalyst: 'Amira Ben',
    createdAt: '2023-10-25 11:15 UTC',
    lastUpdated: '1 hour ago',
    notes: 'State-sponsored threat actor (APT38 / Lazarus Group) exploit proceeds bridged across Ethereum and Arbitrum before liquidation at offshore OTC desk.',
    tags: ['APT38', 'State Sponsored', 'Cross-Chain Bridge', 'Tornado Cash', 'HTX'],
    riskBreakdown: {
      overallScore: 96,
      riskTier: 'critical',
      ofacStatus: true,
      mixerExposurePct: 95.0,
      darknetExposurePct: 0.0,
      bridgeExposurePct: 88.5,
      velocityPerHour: 12.4,
      sanctionMatches: ['OFAC-SDN-DPRK-LAZARUS-2023', 'OFAC-SDN-TORNADO-CASH'],
      factors: [
        {
          category: 'OFAC Sanction Match',
          weight: 40,
          score: 100,
          details: 'Direct attribution to Lazarus Group (APT38) sanctioned cluster',
          flagged: true,
        },
        {
          category: 'Smart Contract Mixer',
          weight: 25,
          score: 99,
          details: '150 ETH routed through Tornado.Cash 100-ETH and 10-ETH pools',
          flagged: true,
        },
        {
          category: 'Cross-Chain Bridge Hopping',
          weight: 20,
          score: 90,
          details: 'Thorchain & Stargate bridge hops used to convert ETH into Tron USDT',
          flagged: true,
        },
        {
          category: 'Offshore OTC Liquidation',
          weight: 15,
          score: 85,
          details: 'Targeted deposit into HTX unverified OTC broker accounts',
          flagged: true,
        }
      ]
    },
    launderingPatterns: [
      {
        id: 'laz-pat-1',
        type: 'cross-chain-bridge',
        name: 'Cross-Chain Bridge Obfuscation',
        severity: 'critical',
        confidence: 96,
        description: 'Attackers converted 150 ETH into 245,000 USDT across Stargate/Thorchain bridges to evade single-chain freeze blacklists.',
        involvedNodeIds: ['laz-node-1', 'laz-node-bridge', 'laz-node-arb'],
        involvedTxHashes: ['0x9922ff11aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda111', '0x3344cc55aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda222']
      },
      {
        id: 'laz-pat-2',
        type: 'mixer-layering',
        name: 'Tornado Cash Batch Mixing',
        severity: 'critical',
        confidence: 99,
        description: '148.5 ETH extracted via decentralized ZK-relayer addresses with anonymized gas sponsorship.',
        involvedNodeIds: ['laz-node-arb', 'laz-node-mixer', 'laz-node-3'],
        involvedTxHashes: ['0x88776655aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda333']
      }
    ],
    crossChainHops: [
      {
        id: 'x-hop-1',
        fromNetwork: 'ETH',
        toNetwork: 'ARB',
        bridgeProtocol: 'Stargate Bridge V2',
        sourceAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        destinationAddress: '0x098B716B8Aaf21512996dC57EB0615e2383E2f96',
        amountIn: 150.0,
        tokenIn: 'ETH',
        amountOut: 149.85,
        tokenOut: 'WETH (Arbitrum)',
        sourceTxHash: '0x9922ff11aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda111',
        destinationTxHash: '0x3344cc55aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda222',
        timestamp: '2023-10-25 11:45 UTC',
        status: 'Completed',
        fee: 0.15
      },
      {
        id: 'x-hop-2',
        fromNetwork: 'ARB',
        toNetwork: 'TRX',
        bridgeProtocol: 'Thorchain Cross-Chain DEX',
        sourceAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
        destinationAddress: '0x53d28326da685fb2ec72b38f33028b14d7a9d51f',
        amountIn: 148.5,
        tokenIn: 'WETH',
        amountOut: 242500,
        tokenOut: 'USDT (TRC-20)',
        sourceTxHash: '0x88776655aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda333',
        destinationTxHash: '0x66554433aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda444',
        timestamp: '2023-10-25 14:10 UTC',
        status: 'Completed',
        fee: 0.35
      }
    ],
    clusters: [
      {
        clusterId: 'clus-laz-staging',
        entityName: 'Lazarus Group Staging Cluster #09',
        entityCategory: 'illicit-entity',
        memberCount: 118,
        totalVolumeUSD: 310000000,
        commonHeuristic: 'Nonce Timing Pattern & Automated ZK Relayer Infrastructure',
        confidence: 94,
        sampleAddresses: [
          '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
          '0x098B716B8Aaf21512996dC57EB0615e2383E2f96'
        ],
        depositTags: ['APT38 Attributed', 'Ronin/Euler Exploit Re-use']
      },
      {
        clusterId: 'clus-htx-otc',
        entityName: 'HTX / Huobi Offshore OTC Desk',
        entityCategory: 'exchange',
        memberCount: 84,
        totalVolumeUSD: 95000000,
        commonHeuristic: 'High-Volume Peer-to-Peer Settlement Liquidity Sweep',
        confidence: 88,
        sampleAddresses: [
          '0x53d28326da685fb2ec72b38f33028b14d7a9d51f'
        ],
        depositTags: ['Offshore VASP', 'High-Risk Counterparty']
      }
    ],
    attribution: {
      vaspName: 'HTX (Formerly Huobi) / OTC Desk',
      vaspType: 'Offshore Centralized Exchange / OTC',
      confidenceScore: 92,
      confidenceLevel: 'High',
      reasoning: 'Substantial bridge outputs crossed to Tron/Arbitrum ecosystems and consolidated directly into HTX OTC Broker cluster account 0x53d2... with known high-volume USDT off-ramping activity.',
      clusterSize: 84,
      destinationWalletTag: 'HTX_Broker_OTC_77',
      subpoenaJurisdiction: 'Seychelles / International MLAT',
      complianceEmail: 'law-enforcement@htx.com',
      heuristicsUsed: [
        'Cross-Chain Bridge Transaction Correlator (Timing & Value delta <0.1%)',
        'ZK Relayer Gas Sponsor Clustering',
        'HTX Internal Omnibus Account Aggregation Heuristic'
      ],
      evidenceItems: [
        {
          id: 'laz-ev-1',
          type: 'timing_correlation',
          title: 'Cross-Chain Bridge Value & Timestamp Match',
          detail: '150 ETH burned on Ethereum mainnet matched exactly with 149.85 WETH minted on Arbitrum 92 seconds later.',
          txHash: '0x9922ff11aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda111',
          confidencePct: 99
        },
        {
          id: 'laz-ev-2',
          type: 'hot_wallet_consolidation',
          title: 'HTX OTC Liquidation Sweep',
          detail: 'Funds consolidated into HTX hot wallet #77 following unverified P2P merchant order settlement.',
          txHash: '0x3344cc55aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda222',
          confidencePct: 91
        }
      ]
    },
    timelineNotes: [
      {
        id: 'laz-n-1',
        authorName: 'Amira Ben',
        authorBadge: 'AB-8821-FORENSIC',
        timestamp: '2023-10-25 11:30 UTC',
        content: 'Exploit transaction identified on Ethereum. Root wallet matches Lazarus Group attribution cluster 09 with OFAC sanctions flags.',
        type: 'note'
      },
      {
        id: 'laz-n-2',
        authorName: 'Marcus Vance',
        authorBadge: 'MV-3102-CYBER',
        timestamp: '2023-10-25 14:40 UTC',
        content: 'Cross-chain bridge hop detected via Stargate into Arbitrum, followed by Tornado Cash smart contract deposit.',
        type: 'status_change'
      }
    ],
    attachments: [
      {
        id: 'laz-att-1',
        name: 'OFAC_Sanctions_Advisory_Lazarus.pdf',
        size: '2.1 MB',
        type: 'application/pdf',
        uploadDate: '2023-10-25 12:00 UTC',
        uploadedBy: 'Amira Ben',
        fileCategory: 'warrant',
        notes: 'Official Treasury Department designation bulletin.'
      }
    ],
    hops: [
      {
        id: 'laz-1',
        time: '04:10 AM',
        timestamp: 1699863000,
        fromAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        toAddress: '0x098B716B8Aaf21512996dC57EB0615e2383E2f96',
        displayAddress: '0x742d...',
        amount: 150.00,
        currency: 'ETH',
        fromNetwork: 'ETH',
        toNetwork: 'ETH',
        isMixer: false,
        isVASP: false,
        txHash: '0x9922ff11aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda111',
        riskScore: 90
      },
      {
        id: 'laz-2',
        time: '06:40 AM',
        timestamp: 1699872000,
        fromAddress: '0x098B716B8Aaf21512996dC57EB0615e2383E2f96',
        toAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
        displayAddress: 'Stargate Bridge Router',
        amount: 149.85,
        currency: 'ETH',
        fromNetwork: 'ETH',
        toNetwork: 'ARB',
        isBridge: true,
        bridgeProtocol: 'Stargate V2',
        isMixer: false,
        isVASP: false,
        txHash: '0x3344cc55aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda222',
        riskScore: 95,
        patternType: 'cross-chain-bridge'
      },
      {
        id: 'laz-3',
        time: '09:15 AM',
        timestamp: 1699881300,
        fromAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
        toAddress: '0x53d28326da685fb2ec72b38f33028b14d7a9d51f',
        displayAddress: 'HTX_Broker_77',
        amount: 148.50,
        currency: 'ETH',
        fromNetwork: 'ARB',
        toNetwork: 'TRX',
        isMixer: false,
        isVASP: true,
        vaspName: 'HTX / Huobi OTC',
        txHash: '0x88776655aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda333',
        riskScore: 85,
        notes: 'Deposit to unverified OTC broker'
      }
    ],
    nodes: [
      {
        id: 'laz-node-1',
        label: 'Lazarus Exploit Node',
        address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
        network: 'ETH',
        type: 'root',
        balance: '0.00 ETH',
        riskLevel: 'critical',
        riskScore: 100,
        x: 80,
        y: 260,
        tags: ['Exploit Origin', 'APT38', 'OFAC Listed'],
        txCount: 19,
        firstSeen: '2023-09-01',
        lastSeen: '2023-10-25',
        isSanctioned: true
      },
      {
        id: 'laz-node-bridge',
        label: 'Stargate Cross-Chain Bridge',
        address: '0x296F55F0Fb284e00226922143885560405767e7E',
        network: 'ETH',
        type: 'bridge',
        entityName: 'Stargate Bridge Router',
        balance: '25,400 ETH',
        riskLevel: 'high',
        riskScore: 85,
        x: 270,
        y: 190,
        tags: ['Cross-Chain Bridge', 'ETH -> ARB'],
        txCount: 890000,
        firstSeen: '2022-03-01',
        lastSeen: '2023-10-25',
        bridgeDetails: {
          protocol: 'Stargate V2',
          targetChain: 'ARB',
          txHash: '0x9922ff11aab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda111'
        }
      },
      {
        id: 'laz-node-arb',
        label: 'Arbitrum Transit Node',
        address: '0x098B716B8Aaf21512996dC57EB0615e2383E2f96',
        network: 'ARB',
        type: 'shell',
        balance: '0.50 WETH',
        riskLevel: 'critical',
        riskScore: 92,
        x: 440,
        y: 260,
        tags: ['Arbitrum Shell', 'Layer 2 Transit'],
        txCount: 4,
        firstSeen: '2023-10-25',
        lastSeen: '2023-10-25'
      },
      {
        id: 'laz-node-mixer',
        label: 'Tornado Cash Pool',
        address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
        network: 'ARB',
        type: 'mixer',
        entityName: 'Tornado Cash Arbitrum Contract',
        balance: '4,200 ETH',
        riskLevel: 'critical',
        riskScore: 99,
        x: 600,
        y: 180,
        tags: ['OFAC Specially Designated', 'ZK Pool'],
        txCount: 45000,
        firstSeen: '2021-08-01',
        lastSeen: '2023-10-25',
        isSanctioned: true
      },
      {
        id: 'laz-node-3',
        label: 'HTX OTC Broker',
        address: '0x53d28326da685fb2ec72b38f33028b14d7a9d51f',
        network: 'TRX',
        type: 'vasp',
        entityName: 'HTX Offshore OTC',
        balance: '2,400 ETH',
        riskLevel: 'high',
        riskScore: 85,
        x: 770,
        y: 260,
        tags: ['OTC Desk', 'Offshore VASP', 'Subpoena Ready'],
        txCount: 9400,
        firstSeen: '2022-03-10',
        lastSeen: '2023-10-25',
        clusterId: 'clus-htx-otc',
        clusterSize: 84
      }
    ],
    links: [
      {
        source: 'laz-node-1',
        target: 'laz-node-bridge',
        amount: 150.00,
        currency: 'ETH',
        txHash: '0x9922ff11...',
        time: '04:10 AM',
        isHighlighted: true,
        isBridge: true,
        bridgeProtocol: 'Stargate Bridge V2',
        patternType: 'cross-chain-bridge'
      },
      {
        source: 'laz-node-bridge',
        target: 'laz-node-arb',
        amount: 149.85,
        currency: 'WETH',
        txHash: '0x3344cc55...',
        time: '04:15 AM',
        isHighlighted: true,
        patternType: 'cross-chain-bridge'
      },
      {
        source: 'laz-node-arb',
        target: 'laz-node-mixer',
        amount: 149.80,
        currency: 'WETH',
        txHash: '0x55667788...',
        time: '06:40 AM',
        isHighlighted: true,
        patternType: 'mixer-layering'
      },
      {
        source: 'laz-node-mixer',
        target: 'laz-node-3',
        amount: 148.50,
        currency: 'USDT',
        txHash: '0x88776655...',
        time: '09:15 AM',
        isHighlighted: true
      }
    ]
  },
  {
    id: 'op-silkroad-v2',
    referenceId: 'OP-2023-SR2-99',
    caseName: 'Darknet Market Asset Liquidation',
    targetAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    network: 'BTC',
    status: 'Subpoena Issued',
    confidence: 'High',
    confidenceScore: 96,
    priority: 'critical',
    assignedAnalyst: 'Marcus Vance',
    createdAt: '2023-11-01 14:00 UTC',
    lastUpdated: '2 hours ago',
    notes: 'Darknet market asset liquidation tracking across nested multi-sig escrow scripts and UTXO clustering consolidating into Kraken Custody Vault.',
    tags: ['Darknet', 'OFAC Listed', 'UTXO Analysis', 'Kraken', 'Subpoena Active'],
    riskBreakdown: {
      overallScore: 94,
      riskTier: 'critical',
      ofacStatus: true,
      mixerExposurePct: 12.0,
      darknetExposurePct: 98.2,
      bridgeExposurePct: 0.0,
      velocityPerHour: 3.2,
      sanctionMatches: ['OFAC-SDN-DARKNET-HYDRA-MARKET'],
      factors: [
        {
          category: 'Darknet Direct Exposure',
          weight: 45,
          score: 98,
          details: 'Direct treasury outflow from Hydra / SilkRoad successor escrow multi-sig',
          flagged: true,
        },
        {
          category: 'Multi-Sig Fan-Out Structuring',
          weight: 25,
          score: 92,
          details: 'Funds structured across 4 intermediary 2-of-3 threshold addresses',
          flagged: true,
        },
        {
          category: 'VASP Identification & KYC',
          weight: 30,
          score: 20,
          details: 'Kraken US regulated custodian vault identified with 96% confidence',
          flagged: false,
        }
      ]
    },
    launderingPatterns: [
      {
        id: 'sr-pat-1',
        type: 'fan-out',
        name: 'Structured Multi-Sig Fan-Out',
        severity: 'high',
        confidence: 94,
        description: '12.5 BTC split into multiple escrow addresses before synchronized deposit into verified exchange vault.',
        involvedNodeIds: ['node-sr-root', 'node-sr-escrow', 'node-sr-kraken'],
        involvedTxHashes: ['aa11bb22cc33dd44ee55ff66aa77bb88cc99dd00ee11ff22aa33bb44cc55dd66']
      }
    ],
    clusters: [
      {
        clusterId: 'clus-kraken-custody',
        entityName: 'Kraken US Custodial Vault',
        entityCategory: 'exchange',
        memberCount: 64,
        totalVolumeUSD: 480000000,
        commonHeuristic: 'Deterministic Change-Address Heuristic & Omnibus Settlement Script',
        confidence: 98,
        sampleAddresses: [
          '3Cbq7aT1tY8kNxUvngVCwMQnD35bFN7vwK',
          '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy'
        ],
        depositTags: ['US FinCEN Registered VASP', 'State of Wyoming SPDI']
      }
    ],
    attribution: {
      vaspName: 'Payward, Inc. (Kraken)',
      vaspType: 'Centralized Exchange (US Regulated / FinCEN MSB)',
      confidenceScore: 96,
      confidenceLevel: 'High',
      reasoning: 'Cluster heuristics and change-address analysis reveal direct liquidation batch transfers settling at Kraken US cold vaults with verified user memo.',
      clusterSize: 64,
      destinationWalletTag: 'Kraken_Settlement_04',
      subpoenaJurisdiction: 'United States (Northern District of California)',
      complianceEmail: 'compliance-requests@kraken.com',
      heuristicsUsed: [
        'Deterministic Change-Address Heuristic (BIP-32 derivation path)',
        'Kraken Omnibus Cold Vault Sweep Verification',
        'Co-spending with Verified Kraken Master Deposit Node'
      ],
      evidenceItems: [
        {
          id: 'sr-ev-1',
          type: 'hot_wallet_consolidation',
          title: 'Settlement into Kraken Master Vault',
          detail: '12.40 BTC swept into verified Kraken Master Custody Wallet #04.',
          txHash: 'cc33dd44ee55ff66aa77bb88cc99dd00ee11ff22aa33bb44cc55dd66',
          confidencePct: 98
        }
      ]
    },
    timelineNotes: [
      {
        id: 'sr-n-1',
        authorName: 'Marcus Vance',
        authorBadge: 'MV-3102-CYBER',
        timestamp: '2023-11-01 14:15 UTC',
        content: 'Darknet liquidation alert triggered by automated intelligence feed. 12.5 BTC moving from dormant wallet.',
        type: 'note'
      },
      {
        id: 'sr-n-2',
        authorName: 'Marcus Vance',
        authorBadge: 'MV-3102-CYBER',
        timestamp: '2023-11-02 09:30 UTC',
        content: 'Formal Subpoena #SUBP-2023-KRK-04 served to Kraken Compliance Legal Team for account preservation and KYC logs.',
        type: 'subpoena_issued'
      }
    ],
    attachments: [
      {
        id: 'sr-att-1',
        name: 'Federal_Subpoena_Kraken_Served.pdf',
        size: '1.8 MB',
        type: 'application/pdf',
        uploadDate: '2023-11-02 09:35 UTC',
        uploadedBy: 'Marcus Vance',
        fileCategory: 'subpoena',
        notes: 'Signed court subpoena requesting full KYC verification records.'
      }
    ],
    hops: [
      {
        id: 'sr-1',
        time: '08:12 AM',
        timestamp: 1699949520,
        fromAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
        toAddress: '1FeexV6bAHb8ybZjqQMjJrcCrHGW9sb6uF',
        displayAddress: '1A1zP...',
        amount: 12.50,
        currency: 'BTC',
        isMixer: false,
        isVASP: false,
        txHash: 'aa11bb22...',
        riskScore: 78
      },
      {
        id: 'sr-2',
        time: '09:45 AM',
        timestamp: 1699955100,
        fromAddress: '1FeexV6bAHb8ybZjqQMjJrcCrHGW9sb6uF',
        toAddress: '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy',
        displayAddress: '3J98t... (MultiSig)',
        amount: 12.45,
        currency: 'BTC',
        isMixer: false,
        isVASP: false,
        txHash: 'bb22cc33...',
        riskScore: 89,
        patternType: 'fan-out'
      },
      {
        id: 'sr-3',
        time: '11:30 AM',
        timestamp: 1699961400,
        fromAddress: '3J98t1WpEZ73CNmQviecrnyiWrnqRhWNLy',
        toAddress: '3Cbq7aT1tY8kNxUvngVCwMQnD35bFN7vwK',
        displayAddress: 'Kraken_Custodian',
        amount: 12.40,
        currency: 'BTC',
        isMixer: false,
        isVASP: true,
        vaspName: 'Kraken',
        txHash: 'cc33dd44...',
        riskScore: 15
      }
    ],
    nodes: [
      {
        id: 'node-sr-root',
        label: 'Darknet Treasury',
        address: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
        network: 'BTC',
        type: 'root',
        balance: '0.00 BTC',
        riskLevel: 'critical',
        riskScore: 98,
        x: 100,
        y: 250,
        tags: ['Treasury', 'SilkRoad Entity', 'OFAC Listed'],
        txCount: 520,
        firstSeen: '2013-05-10',
        lastSeen: '2023-11-01',
        isSanctioned: true
      },
      {
        id: 'node-sr-escrow',
        label: 'Escrow MultiSig',
        address: '1FeexV6bAHb8ybZjqQMjJrcCrHGW9sb6uF',
        network: 'BTC',
        type: 'shell',
        balance: '2.10 BTC',
        riskLevel: 'high',
        riskScore: 88,
        x: 400,
        y: 250,
        tags: ['Escrow', 'MultiSig', 'Layering'],
        txCount: 38,
        firstSeen: '2023-10-15',
        lastSeen: '2023-11-01'
      },
      {
        id: 'node-sr-kraken',
        label: 'Kraken Custodian',
        address: '3Cbq7aT1tY8kNxUvngVCwMQnD35bFN7vwK',
        network: 'BTC',
        type: 'vasp',
        entityName: 'Kraken Exchange',
        balance: '82,000 BTC',
        riskLevel: 'low',
        riskScore: 15,
        x: 700,
        y: 250,
        tags: ['VASP', 'US Regulated', 'Subpoena Served'],
        txCount: 1500000,
        firstSeen: '2016-01-01',
        lastSeen: '2023-11-01',
        clusterId: 'clus-kraken-custody',
        clusterSize: 64
      }
    ],
    links: [
      {
        source: 'node-sr-root',
        target: 'node-sr-escrow',
        amount: 12.50,
        currency: 'BTC',
        txHash: 'aa11bb22...',
        time: '08:12 AM',
        isHighlighted: true,
        patternType: 'fan-out'
      },
      {
        source: 'node-sr-escrow',
        target: 'node-sr-kraken',
        amount: 12.40,
        currency: 'BTC',
        txHash: 'cc33dd44...',
        time: '11:30 AM',
        isHighlighted: true
      }
    ]
  },
  {
    id: 'project-tornado',
    referenceId: 'FIN-2023-TC-44',
    caseName: 'Tornado Cash Relayer & Coinbase Prime',
    targetAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    network: 'ETH',
    status: 'Asset Frozen',
    confidence: 'High',
    confidenceScore: 98,
    priority: 'critical',
    assignedAnalyst: 'Special Agent J. Miller',
    createdAt: '2023-11-10 16:20 UTC',
    lastUpdated: '3 days ago',
    notes: 'Smart contract liquidity pool clustering and relayer fee extraction profiling. Relayer operator identified and funds frozen at Coinbase Prime.',
    tags: ['OFAC Sanctions', 'Smart Contract', 'Relayers', 'Coinbase Prime', 'Asset Frozen'],
    riskBreakdown: {
      overallScore: 98,
      riskTier: 'critical',
      ofacStatus: true,
      mixerExposurePct: 100.0,
      darknetExposurePct: 0.0,
      bridgeExposurePct: 0.0,
      velocityPerHour: 8.5,
      sanctionMatches: ['OFAC-SDN-TORNADO-CASH-CONTRACTS'],
      factors: [
        {
          category: 'OFAC Sanctioned Smart Contract',
          weight: 50,
          score: 100,
          details: 'Direct interaction with OFAC-designated Tornado Cash router contract',
          flagged: true,
        },
        {
          category: 'Relayer Gas Subsidy Infrastructure',
          weight: 30,
          score: 95,
          details: 'Centralized relayer node subsidizing anonymous transaction fees',
          flagged: true,
        },
        {
          category: 'Asset Freeze Enforcement',
          weight: 20,
          score: 10,
          details: 'Coinbase Compliance successfully executed emergency asset freeze',
          flagged: false,
        }
      ]
    },
    launderingPatterns: [
      {
        id: 'tc-pat-1',
        type: 'mixer-layering',
        name: 'Relayer Fee Extraction & Pooling',
        severity: 'critical',
        confidence: 98,
        description: 'Relayer collected 0.3% protocol fee on 50 ETH anonymized withdrawals and consolidated into Coinbase Institutional account.',
        involvedNodeIds: ['tc-node-1', 'tc-node-2'],
        involvedTxHashes: ['0x8899aabbccddeeff00112233445566778899aabbccddeeff0011223344556677']
      }
    ],
    clusters: [
      {
        clusterId: 'clus-cb-prime',
        entityName: 'Coinbase Custody / Prime Vault',
        entityCategory: 'exchange',
        memberCount: 310,
        totalVolumeUSD: 1200000000,
        commonHeuristic: 'Institutional Multi-Sig Authorization & Internal Sweeper',
        confidence: 99,
        sampleAddresses: [
          '0x503828976D22510aad0201ac7EC88293211A23Da',
          '0x71C8Dc4F1b4dC1e7e4B1C568c0919fB2fC4D116a'
        ],
        depositTags: ['Coinbase Prime Institutional', 'US FinCEN Compliant']
      }
    ],
    attribution: {
      vaspName: 'Coinbase Global, Inc.',
      vaspType: 'Centralized Exchange (US Compliant / Public NASDAQ: COIN)',
      confidenceScore: 98,
      confidenceLevel: 'High',
      reasoning: 'Relayer gas subsidizer addresses mapped directly to KYC-verified Coinbase developer institutional account. Asset freeze successfully placed on 49.95 ETH.',
      clusterSize: 310,
      destinationWalletTag: 'Coinbase_US_Prime',
      subpoenaJurisdiction: 'United States (Southern District of New York)',
      complianceEmail: 'subpoenas@coinbase.com',
      heuristicsUsed: [
        'Relayer Contract Gas Funding Lineage',
        'Direct On-Chain KYC Verification Signature',
        'Coinbase Prime Settlement Architecture Mapping'
      ],
      evidenceItems: [
        {
          id: 'tc-ev-1',
          type: 'deposit_memo',
          title: 'Institutional Deposit Identifier Match',
          detail: 'Transaction payload included Coinbase institutional routing identifier.',
          txHash: '0x8899aabbccddeeff00112233445566778899aabbccddeeff0011223344556677',
          confidencePct: 99
        }
      ]
    },
    timelineNotes: [
      {
        id: 'tc-n-1',
        authorName: 'Special Agent J. Miller',
        authorBadge: 'FA-9041-INTEL',
        timestamp: '2023-11-10 16:30 UTC',
        content: 'Tornado Cash relayer identified taking fees and depositing into Coinbase Prime.',
        type: 'note'
      },
      {
        id: 'tc-n-2',
        authorName: 'Special Agent J. Miller',
        authorBadge: 'FA-9041-INTEL',
        timestamp: '2023-11-11 11:00 UTC',
        content: 'Coinbase Legal and Compliance confirmed 49.95 ETH frozen pending judicial forfeiture proceedings.',
        type: 'status_change'
      }
    ],
    attachments: [
      {
        id: 'tc-att-1',
        name: 'Coinbase_Asset_Freeze_Confirmation.pdf',
        size: '640 KB',
        type: 'application/pdf',
        uploadDate: '2023-11-11 11:05 UTC',
        uploadedBy: 'Special Agent J. Miller',
        fileCategory: 'other',
        notes: 'Compliance receipt verifying account block and frozen asset custody.'
      }
    ],
    hops: [
      {
        id: 'tc-1',
        time: '01:10 AM',
        timestamp: 1699751400,
        fromAddress: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
        toAddress: '0x71C8Dc4F1b4dC1e7e4B1C568c0919fB2fC4D116a',
        displayAddress: '0xdAC1... (Tornado Router)',
        amount: 50.00,
        currency: 'ETH',
        isMixer: true,
        isVASP: false,
        txHash: '0x8899aabb...',
        riskScore: 99,
        patternType: 'mixer-layering'
      },
      {
        id: 'tc-2',
        time: '03:40 AM',
        timestamp: 1699760400,
        fromAddress: '0x71C8Dc4F1b4dC1e7e4B1C568c0919fB2fC4D116a',
        toAddress: '0x503828976D22510aad0201ac7EC88293211A23Da',
        displayAddress: 'Coinbase_Prime_Vault',
        amount: 49.95,
        currency: 'ETH',
        isMixer: false,
        isVASP: true,
        vaspName: 'Coinbase',
        txHash: '0x11223344...',
        riskScore: 10
      }
    ],
    nodes: [
      {
        id: 'tc-node-1',
        label: 'Tornado Router',
        address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
        network: 'ETH',
        type: 'mixer',
        entityName: 'Tornado Smart Contract',
        balance: '42,000 ETH',
        riskLevel: 'critical',
        riskScore: 100,
        x: 150,
        y: 250,
        tags: ['Sanctioned Protocol', 'OFAC Listed'],
        txCount: 89000,
        firstSeen: '2020-05-15',
        lastSeen: '2023-11-10',
        isSanctioned: true
      },
      {
        id: 'tc-node-2',
        label: 'Coinbase Prime Vault',
        address: '0x503828976D22510aad0201ac7EC88293211A23Da',
        network: 'ETH',
        type: 'vasp',
        entityName: 'Coinbase Custody',
        balance: '350,000 ETH',
        riskLevel: 'clean',
        riskScore: 10,
        x: 650,
        y: 250,
        tags: ['Regulated VASP', 'KYC Verified', 'Asset Frozen'],
        txCount: 4200000,
        firstSeen: '2015-11-01',
        lastSeen: '2023-11-10',
        clusterId: 'clus-cb-prime',
        clusterSize: 310
      }
    ],
    links: [
      {
        source: 'tc-node-1',
        target: 'tc-node-2',
        amount: 50.00,
        currency: 'ETH',
        txHash: '0x8899aabb...',
        time: '01:10 AM',
        isHighlighted: true,
        patternType: 'mixer-layering'
      }
    ]
  }
];

export const initialWatchlistAlerts: WatchlistAlert[] = [
  {
    id: 'alert-1',
    caseId: 'lazarus-nexus',
    caseReference: 'APT-38-LAZ-09',
    walletAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    network: 'ETH',
    timestamp: '12 mins ago',
    severity: 'critical',
    title: 'High-Risk Cross-Chain Bridge Outflow',
    description: 'Watched wallet initiated a 45.2 ETH deposit into Stargate Bridge contract with destination Arbitrum.',
    amount: 45.2,
    currency: 'ETH',
    targetEntity: 'Stargate Bridge V2',
    txHash: '0xfa9128ea901823bc891029384019283740192837401928374019283740192837',
    isRead: false
  },
  {
    id: 'alert-2',
    caseId: 'ca-2023-891a',
    caseReference: 'CA-2023-891A',
    walletAddress: '1NDyJtNTjmwk5xPNhjgAMu4HDHigtobu1s',
    network: 'BTC',
    timestamp: '42 mins ago',
    severity: 'high',
    title: 'VASP Cold Vault Sweep Executed',
    description: '1.20 BTC swept into Binance Primary Omnibus Cold Vault from flagged intermediary node.',
    amount: 1.20,
    currency: 'BTC',
    targetEntity: 'Binance Cold Vault #03',
    txHash: 'ff8e9e4faab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda22f',
    isRead: false
  },
  {
    id: 'alert-3',
    caseId: 'op-silkroad-v2',
    caseReference: 'OP-2023-SR2-99',
    walletAddress: '1FeexV6bAHb8ybZjqQMjJrcCrHGW9sb6uF',
    network: 'BTC',
    timestamp: '2 hours ago',
    severity: 'medium',
    title: 'Multi-Sig Key Signature Added',
    description: 'Secondary signature appended to 2-of-3 threshold script holding 2.10 BTC.',
    amount: 2.10,
    currency: 'BTC',
    targetEntity: 'Multi-Sig Escrow Node',
    txHash: 'cc33dd44ee55ff66aa77bb88cc99dd00ee11ff22aa33bb44cc55dd66',
    isRead: true
  }
];

export const mockWatchlistAlerts = initialWatchlistAlerts;

export const samplePresetInvestigations = [
  {
    title: 'OP-2023-A77-B (Binance VASP Attribution & Peel Chain)',
    referenceId: 'OP-2023-A77-B',
    network: 'BTC' as const,
    targetAddress: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    priority: 'high' as const,
    notes: 'Multi-hop ransomware extortion tracing leading to CoinJoin mixer and Binance VASP consolidation.'
  },
  {
    title: 'LAZ-ETH-HEIST (Lazarus Group Cross-Chain Bridge & HTX)',
    referenceId: 'LAZ-ETH-HEIST-82',
    network: 'ETH' as const,
    targetAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    priority: 'critical' as const,
    notes: 'State-sponsored threat actor laundering through Stargate/Thorchain cross-chain bridges and OTC desks.'
  },
  {
    title: 'SOL-DRAIN-EXPLOIT (Solana Phishing & Jupiter Swap)',
    referenceId: 'SOL-DRAIN-2023',
    network: 'SOL' as const,
    targetAddress: '9WzDXwBbmkg8ZTbNMqUxvQRAyrZzDsGYdLVL9zYtAWWM',
    priority: 'medium' as const,
    notes: 'High-speed automated sweeper draining private keys, routing via Jupiter DEX aggregator.'
  },
  {
    title: 'TRX-USDT-TERROR-FIN (Tron USDT High-Velocity OTC Pool)',
    referenceId: 'TRX-TF-909',
    network: 'TRX' as const,
    targetAddress: 'TLa2f6VPqDgRE67v1736s7bJ6MLwkGeZwK',
    priority: 'critical' as const,
    notes: 'Tether USDT illicit transit across Tron high-throughput OTC settlement clusters.'
  }
];
