import React, { useState } from 'react';
import { ScreenView, CaseInvestigation, UserProfile } from './types';
import { initialCases, currentUser } from './data/mockData';
import { resolveUserProfile } from './utils/user';
import { Sidebar } from './components/Sidebar';
import { TopNavbar } from './components/TopNavbar';
import { LoginScreen } from './components/LoginScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { NewInvestigationScreen } from './components/NewInvestigationScreen';
import { WalletTraceScreen } from './components/WalletTraceScreen';
import { CasesScreen } from './components/CasesScreen';
import { ReportsScreen } from './components/ReportsScreen';
import { ToolsScreen } from './components/ToolsScreen';
import { SettingsScreen } from './components/SettingsScreen';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [currentScreen, setCurrentScreen] = useState<ScreenView>('dashboard');
  const [cases, setCases] = useState<CaseInvestigation[]>(initialCases);
  const [activeCase, setActiveCase] = useState<CaseInvestigation>(initialCases[0]);
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const stored = localStorage.getItem('chain_attribution_user');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      // localStorage may be restricted in sandbox
    }
    return currentUser;
  });
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogin = (userOrProfile: UserProfile | { name?: string; email?: string } | string) => {
    let resolvedProfile: UserProfile;
    if (typeof userOrProfile === 'string') {
      resolvedProfile = resolveUserProfile(undefined, userOrProfile);
    } else if ('badgeId' in userOrProfile && userOrProfile.badgeId) {
      resolvedProfile = userOrProfile as UserProfile;
    } else {
      resolvedProfile = resolveUserProfile(userOrProfile.name, userOrProfile.email);
    }

    setUser(resolvedProfile);
    try {
      localStorage.setItem('chain_attribution_user', JSON.stringify(resolvedProfile));
    } catch (e) {
      // Ignore storage errors in sandbox
    }
    setIsAuthenticated(true);
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentScreen('login');
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setUser(updatedUser);
    try {
      localStorage.setItem('chain_attribution_user', JSON.stringify(updatedUser));
    } catch (e) {
      // Ignore storage errors in sandbox
    }
  };

  const handleSelectCase = (caseItem: CaseInvestigation) => {
    setActiveCase(caseItem);
    setCurrentScreen('wallet-trace');
  };

  const handleUpdateCase = (updatedCase: CaseInvestigation) => {
    setCases(prev => prev.map(c => (c.id === updatedCase.id ? updatedCase : c)));
    if (activeCase.id === updatedCase.id) {
      setActiveCase(updatedCase);
    }
  };

  const handleStartTrace = (newCaseData: Partial<CaseInvestigation>) => {
    const newId = `ca-${Date.now()}`;
    const newCase: CaseInvestigation = {
      id: newId,
      referenceId: newCaseData.referenceId || `CA-${Date.now().toString().slice(-4)}`,
      caseName: newCaseData.caseName || 'New Forensic Trace',
      targetAddress: newCaseData.targetAddress || '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
      network: newCaseData.network || 'BTC',
      status: newCaseData.status || 'In Progress',
      confidence: 'High',
      confidenceScore: Math.floor(Math.random() * 8) + 91,
      priority: newCaseData.priority || 'high',
      assignedAnalyst: user.name,
      createdAt: 'Just now',
      lastUpdated: 'Live Telemetry Active',
      notes: newCaseData.notes || 'Initiated forensic trace graph traversal.',
      tags: ['Active Trace', 'Clustering', 'Live Heuristics'],
      riskBreakdown: {
        overallScore: 88,
        riskTier: 'high',
        mixerExposurePct: 65,
        darknetExposurePct: 12,
        bridgeExposurePct: 25,
        velocityPerHour: 3.8,
        ofacStatus: false,
        sanctionMatches: [],
        factors: [
          { category: 'Mixer Interaction', score: 92, weight: 40, flagged: true, details: 'Transferred through high-anonymity CoinJoin pool.' },
          { category: 'Peel Chain Structuring', score: 85, weight: 30, flagged: true, details: 'Fixed-denomination peeling observed over 4 hops.' },
          { category: 'VASP Liquidation', score: 78, weight: 30, flagged: false, details: 'Converging into Binance Hot Wallet cluster.' }
        ]
      },
      launderingPatterns: [
        {
          id: 'pat-1',
          type: 'peel-chain',
          name: 'Fixed-Output Peel Chain',
          severity: 'high',
          confidence: 94,
          description: 'Automated peeling of change outputs into intermediary shell wallets.',
          involvedNodeIds: ['node-root', 'node-shell1', 'node-shell2']
        },
        {
          id: 'pat-2',
          type: 'mixer-layering',
          name: 'Zero-Knowledge Mixer Obfuscation',
          severity: 'critical',
          confidence: 98,
          description: 'Funds routed through CoinJoin pooling mixer to break transactional graph linkage.',
          involvedNodeIds: ['node-shell1', 'node-mixer', 'node-shell2']
        }
      ],
      clusters: [
        {
          clusterId: 'cls-1',
          entityName: 'Binance Liquidation Cluster #14',
          entityCategory: 'exchange',
          memberCount: 36,
          totalVolumeUSD: 84500000,
          confidence: 95,
          commonHeuristic: 'Common-Input Ownership & 120s Sweep Cadence',
          sampleAddresses: [
            '1NDyJtNTjmwk5xPNhjgAMu4HDHigtobu1s',
            '1AnDyT932jksdf90123kasd0123jaksd',
            '39Akmsdf81923jksdf90123jkasdf091'
          ],
          depositTags: ['Deposit Hot Wallet', 'Binance Global']
        }
      ],
      attribution: {
        vaspName: 'Binance',
        vaspType: 'Centralized Exchange (VASP)',
        confidenceScore: 94,
        confidenceLevel: 'High',
        reasoning: `Direct deposit observed converging into known Binance Hot Wallet cluster after 3 intermediary hops through newly established shell addresses for ${newCaseData.targetAddress}.`,
        clusterSize: 36,
        destinationWalletTag: 'Binance_14 (Deposit Hot Wallet)',
        heuristicsUsed: [
          'Common-Input Ownership (Heuristic 1)',
          '120-Second Automated Sweeping Signature',
          'VASP Deposit Memo Identifier Extraction',
          'Known Hot-Wallet Consolidation Cluster'
        ],
        subpoenaJurisdiction: 'FinCEN / Global Compliance',
        complianceEmail: 'compliance-intake@binance.com',
        evidenceItems: [
          {
            id: 'ev-1',
            type: 'sweep_signature',
            title: 'Sweeping Cadence Proof',
            detail: 'Unspent output consolidated into hot wallet cluster within 120 seconds.',
            confidencePct: 96,
            txHash: '4a5e1e4ba3910c82f91048b29103982103984019284019284019283019283019'
          }
        ]
      },
      hops: [
        {
          id: `hop-${Date.now()}-1`,
          time: '10:42 AM',
          timestamp: Date.now() - 18000000,
          fromAddress: newCaseData.targetAddress || '1A1zP...',
          toAddress: 'bc1q9x820akmsd98213jaksd90123asjdm2',
          displayAddress: (newCaseData.targetAddress || '1A1zP...').slice(0, 6) + '...',
          amount: 4.50,
          currency: newCaseData.network || 'BTC',
          isMixer: false,
          isVASP: false,
          riskScore: 65
        },
        {
          id: `hop-${Date.now()}-2`,
          time: '11:15 AM',
          timestamp: Date.now() - 14400000,
          fromAddress: 'bc1q9x820akmsd98213jaksd90123asjdm2',
          toAddress: '34xp4vRoCGJym3xR7yCVPFHoCNxv4Twseo',
          displayAddress: 'bc1q...',
          amount: 4.49,
          currency: newCaseData.network || 'BTC',
          isMixer: false,
          isVASP: false,
          riskScore: 82
        },
        {
          id: `hop-${Date.now()}-3`,
          time: '12:01 PM',
          timestamp: Date.now() - 10800000,
          fromAddress: '34xp4vRoCGJym3xR7yCVPFHoCNxv4Twseo',
          toAddress: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
          displayAddress: '34xp... (Mixer)',
          amount: 4.45,
          currency: newCaseData.network || 'BTC',
          isMixer: true,
          isVASP: false,
          riskScore: 98
        },
        {
          id: `hop-${Date.now()}-4`,
          time: '14:30 PM',
          timestamp: Date.now() - 3600000,
          fromAddress: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
          toAddress: '1NDyJtNTjmwk5xPNhjgAMu4HDHigtobu1s',
          displayAddress: '1BvBM...',
          amount: 1.20,
          currency: newCaseData.network || 'BTC',
          isMixer: false,
          isVASP: false,
          riskScore: 55
        },
        {
          id: `hop-${Date.now()}-5`,
          time: '15:45 PM',
          timestamp: Date.now(),
          fromAddress: '1NDyJtNTjmwk5xPNhjgAMu4HDHigtobu1s',
          toAddress: '1NDyJtNTjmwk5xPNhjgAMu4HDHigtobu1s',
          displayAddress: 'Binance_14',
          amount: 1.20,
          currency: newCaseData.network || 'BTC',
          isMixer: false,
          isVASP: true,
          vaspName: 'Binance',
          riskScore: 20
        }
      ],
      nodes: [
        {
          id: 'node-root',
          label: 'Origin Target',
          address: newCaseData.targetAddress || '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
          type: 'root',
          balance: '0.00 BTC (Drained)',
          riskLevel: 'critical',
          riskScore: 95,
          x: 80,
          y: 260,
          tags: ['Source Target'],
          txCount: 14,
          firstSeen: '2023-10-12',
          lastSeen: '2023-11-14'
        },
        {
          id: 'node-shell1',
          label: 'Shell Node 1',
          address: 'bc1q9x820akmsd98213jaksd90123asjdm2',
          type: 'shell',
          balance: '0.01 BTC',
          riskLevel: 'high',
          riskScore: 78,
          x: 230,
          y: 180,
          tags: ['Intermediary'],
          txCount: 2,
          firstSeen: '2023-11-14',
          lastSeen: '2023-11-14'
        },
        {
          id: 'node-mixer',
          label: 'Tornado / Mixer Pool',
          address: '34xp4vRoCGJym3xR7yCVPFHoCNxv4Twseo',
          type: 'mixer',
          entityName: 'CoinJoin Mixer Service',
          balance: '458.20 BTC',
          riskLevel: 'critical',
          riskScore: 99,
          x: 400,
          y: 260,
          tags: ['Mixer', 'OFAC Alert'],
          txCount: 4210,
          firstSeen: '2021-04-01',
          lastSeen: '2023-11-14',
          isSanctioned: true
        },
        {
          id: 'node-shell2',
          label: 'Consolidation Shell',
          address: '1BvBMSEYstWetqTFn5Au4m4GFg7xJaNVN2',
          type: 'shell',
          balance: '3.25 BTC',
          riskLevel: 'medium',
          riskScore: 56,
          x: 570,
          y: 330,
          tags: ['Peel Node'],
          txCount: 8,
          firstSeen: '2023-11-14',
          lastSeen: '2023-11-14'
        },
        {
          id: 'node-vasp',
          label: 'Binance Hot Wallet #14',
          address: '1NDyJtNTjmwk5xPNhjgAMu4HDHigtobu1s',
          type: 'vasp',
          entityName: 'Binance VASP',
          balance: '14,290.50 BTC',
          riskLevel: 'low',
          riskScore: 18,
          x: 740,
          y: 260,
          tags: ['Regulated VASP', 'KYC Verified'],
          txCount: 840900,
          firstSeen: '2018-03-15',
          lastSeen: '2023-11-14'
        }
      ],
      links: [
        {
          source: 'node-root',
          target: 'node-shell1',
          amount: 4.50,
          currency: newCaseData.network || 'BTC',
          txHash: '4a5e1e4b...',
          time: '10:42 AM',
          isHighlighted: true
        },
        {
          source: 'node-shell1',
          target: 'node-mixer',
          amount: 4.49,
          currency: newCaseData.network || 'BTC',
          txHash: '9b1e2e4c...',
          time: '11:15 AM',
          isHighlighted: true
        },
        {
          source: 'node-mixer',
          target: 'node-shell2',
          amount: 4.45,
          currency: newCaseData.network || 'BTC',
          txHash: 'cc2e3e4d...',
          time: '12:01 PM',
          isHighlighted: true
        },
        {
          source: 'node-shell2',
          target: 'node-vasp',
          amount: 1.20,
          currency: newCaseData.network || 'BTC',
          txHash: 'ff8e9e4f...',
          time: '15:45 PM',
          isHighlighted: true
        }
      ]
    };

    setCases(prev => [newCase, ...prev]);
    setActiveCase(newCase);
    setCurrentScreen('wallet-trace');
  };

  // If not authenticated, render Login Screen
  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#f7f9fb] text-[#191c1e] flex flex-col font-['Inter']">
      {/* Fixed Sidebar */}
      <Sidebar
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        onLogout={handleLogout}
        user={user}
      />

      {/* Top Navbar */}
      <TopNavbar
        user={user}
        cases={cases}
        onSelectCase={handleSelectCase}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenNewTrace={() => setCurrentScreen('new-investigation')}
      />

      {/* Main Content Area */}
      <main className="ml-[260px] mt-16 flex-1 min-h-[calc(100vh-64px)] overflow-y-auto">
        {currentScreen === 'dashboard' && (
          <DashboardScreen
            cases={cases}
            user={user}
            onSelectCase={handleSelectCase}
            onViewAllCases={() => setCurrentScreen('cases')}
            onNewInvestigation={() => setCurrentScreen('new-investigation')}
          />
        )}

        {currentScreen === 'new-investigation' && (
          <NewInvestigationScreen
            user={user}
            onCancel={() => setCurrentScreen('dashboard')}
            onStartTrace={handleStartTrace}
          />
        )}

        {currentScreen === 'wallet-trace' && (
          <WalletTraceScreen
            currentCase={activeCase}
            currentUser={user}
            onBackToCases={() => setCurrentScreen('cases')}
            onOpenReport={() => setCurrentScreen('reports')}
            onUpdateCase={handleUpdateCase}
          />
        )}

        {currentScreen === 'cases' && (
          <CasesScreen
            cases={cases}
            currentUser={user}
            onSelectCase={handleSelectCase}
            onNewInvestigation={() => setCurrentScreen('new-investigation')}
            onUpdateCase={handleUpdateCase}
          />
        )}

        {currentScreen === 'reports' && (
          <ReportsScreen
            cases={cases}
            activeCase={activeCase}
            user={user}
            onSelectCase={handleSelectCase}
          />
        )}

        {currentScreen === 'tools' && <ToolsScreen />}

        {currentScreen === 'settings' && (
          <SettingsScreen user={user} onUpdateUser={handleUpdateUser} />
        )}
      </main>
    </div>
  );
}
