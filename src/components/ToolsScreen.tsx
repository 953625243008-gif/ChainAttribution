import React, { useState } from 'react';
import { BlockchainNetwork } from '../types';

export const ToolsScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'risk' | 'ofac' | 'vasp'>('risk');
  const [addressInput, setAddressInput] = useState('1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa');
  const [selectedNetwork, setSelectedNetwork] = useState<BlockchainNetwork>('BTC');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<{
    riskScore: number;
    riskCategory: string;
    sanctioned: boolean;
    clusterEntity: string;
    peelHops: number;
    tags: string[];
    details: string;
  } | null>({
    riskScore: 84,
    riskCategory: 'High Risk (Layered Mixing)',
    sanctioned: false,
    clusterEntity: 'CoinJoin / Wasabi Peel Network',
    peelHops: 4,
    tags: ['Peel Chain', 'CoinJoin Input', 'VASP Convergence'],
    details: 'Address exhibits peel chain characteristics with automated sweep patterns converging into centralized exchange liquidity pools.'
  });

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addressInput.trim()) return;
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      const isMixer = addressInput.toLowerCase().includes('mixer') || addressInput.toLowerCase().includes('34xp') || addressInput.toLowerCase().includes('0xdac1');
      const isVasp = addressInput.toLowerCase().includes('binance') || addressInput.toLowerCase().includes('coinbase') || addressInput.toLowerCase().includes('1ndy');

      if (isMixer) {
        setScanResult({
          riskScore: 98,
          riskCategory: 'Critical Risk (Sanctioned Mixing Service)',
          sanctioned: true,
          clusterEntity: 'OFAC-Designated Anonymity Protocol',
          peelHops: 12,
          tags: ['OFAC Listed', 'High Anonymity', 'Darknet Linked'],
          details: 'Subject address is a flagged smart contract / mixer router with zero-knowledge obfuscation.'
        });
      } else if (isVasp) {
        setScanResult({
          riskScore: 12,
          riskCategory: 'Low Risk (Regulated VASP Custodian)',
          sanctioned: false,
          clusterEntity: 'Regulated Exchange Hot Wallet',
          peelHops: 1,
          tags: ['KYC Verified', 'Regulated VASP', 'Subpoena Ready'],
          details: 'Address is part of an officially identified institutional exchange custodian cluster.'
        });
      } else {
        setScanResult({
          riskScore: Math.floor(Math.random() * 40) + 50,
          riskCategory: 'Medium-High Risk (Unverified Intermediary)',
          sanctioned: false,
          clusterEntity: 'Unattributed Shell Cluster',
          peelHops: 3,
          tags: ['Fresh Address', 'Layering Hop', 'Rapid Outflow'],
          details: 'Address created recently with rapid pass-through transit of funds.'
        });
      }
    }, 500);
  };

  const vaspDirectory = [
    { name: 'Binance', type: 'Centralized Exchange (VASP)', jurisdiction: 'Global / Multi-Entity', clusterCount: '1,420,000+', riskRating: 'Standard Regulated' },
    { name: 'Coinbase Custody', type: 'US Public Exchange (VASP)', jurisdiction: 'United States (FinCEN / NYDFS)', clusterCount: '890,000+', riskRating: 'High Compliance' },
    { name: 'Kraken Exchange', type: 'Centralized Exchange (VASP)', jurisdiction: 'United States / EU', clusterCount: '520,000+', riskRating: 'High Compliance' },
    { name: 'OKX / OKX OTC', type: 'Offshore Exchange (VASP)', jurisdiction: 'Seychelles / Global', clusterCount: '480,000+', riskRating: 'Medium Monitoring' },
    { name: 'HTX / Huobi OTC', type: 'Offshore Exchange (VASP)', jurisdiction: 'Global', clusterCount: '310,000+', riskRating: 'Enhanced Due Diligence' },
    { name: 'Tornado Cash (Sanctioned)', type: 'Mixing Smart Contract', jurisdiction: 'Decentralized (OFAC SDN)', clusterCount: '14,200+', riskRating: 'Blocked Entity' }
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-[28px] font-bold text-slate-900 tracking-tight">
          Forensic Intelligence Toolbox
        </h1>
        <p className="text-[13px] text-slate-500 mt-0.5">
          Real-time risk scoring, sanctions verification, and VASP directory lookup.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveTab('risk')}
          className={`px-4 py-2 rounded-xl text-[13px] font-semibold transition-all ${
            activeTab === 'risk' ? 'bg-slate-900 text-white shadow-xs' : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          Address Risk &amp; Cluster Scanner
        </button>
        <button
          onClick={() => setActiveTab('vasp')}
          className={`px-4 py-2 rounded-xl text-[13px] font-semibold transition-all ${
            activeTab === 'vasp' ? 'bg-slate-900 text-white shadow-xs' : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          VASP Entity Directory
        </button>
      </div>

      {activeTab === 'risk' ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Scanner Input Card */}
          <div className="md:col-span-6 bento-card p-6">
            <h3 className="text-[18px] font-bold text-slate-900 mb-1">
              Deep Address Profiler
            </h3>
            <p className="text-[12px] text-slate-500 mb-5">
              Query heuristic databases to calculate exposure to darknet, sanctioned pools, and exchange clusters.
            </p>

            <form onSubmit={handleScan} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                  Blockchain Network
                </label>
                <select
                  value={selectedNetwork}
                  onChange={e => setSelectedNetwork(e.target.value as BlockchainNetwork)}
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-[13px] bg-slate-50 outline-none focus:bg-white focus:border-slate-900"
                >
                  <option value="BTC">Bitcoin (BTC)</option>
                  <option value="ETH">Ethereum (ETH)</option>
                  <option value="SOL">Solana (SOL)</option>
                  <option value="TRX">Tron (TRX)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                  Target Address or Hash
                </label>
                <input
                  type="text"
                  value={addressInput}
                  onChange={e => setAddressInput(e.target.value)}
                  placeholder="Enter 0x... or 1A1z..."
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl font-code text-[13px] bg-slate-50 outline-none focus:bg-white focus:border-slate-900"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  disabled={isScanning}
                  className="w-full py-2.5 bg-slate-900 text-white text-[13px] font-bold rounded-xl hover:bg-slate-800 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  {isScanning ? (
                    <span>Analyzing Cluster...</span>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[18px]">radar</span>
                      <span>Run Risk Scan</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Scanner Result Card */}
          <div className="md:col-span-6 bento-card p-6 flex flex-col justify-between">
            {scanResult ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Scan Result</span>
                    <h4 className="text-[16px] font-bold text-slate-900">{scanResult.riskCategory}</h4>
                  </div>
                  <div className="text-right">
                    <span className={`text-[28px] font-bold ${scanResult.riskScore > 75 ? 'text-red-600' : scanResult.riskScore > 40 ? 'text-amber-600' : 'text-emerald-700'}`}>
                      {scanResult.riskScore}/100
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-[12px]">
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Identified Cluster:</span>
                    <span className="font-semibold text-slate-900">{scanResult.clusterEntity}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">OFAC SDN Status:</span>
                    <span className={`font-bold ${scanResult.sanctioned ? 'text-red-700' : 'text-emerald-700'}`}>
                      {scanResult.sanctioned ? 'SANCTIONED (MATCH)' : 'CLEARED (NO MATCH)'}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Peel Depth:</span>
                    <span className="font-code font-semibold text-slate-900">{scanResult.peelHops} Hops to Liquidator</span>
                  </div>
                </div>

                <div className="pt-2">
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1">Intelligence Heuristics:</span>
                  <p className="text-[12px] text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {scanResult.details}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {scanResult.tags.map((t, i) => (
                    <span key={i} className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-500">
                <span className="material-symbols-outlined text-[36px] text-slate-400 mb-2 block">search</span>
                Enter an address to calculate risk metrics.
              </div>
            )}
          </div>
        </div>
      ) : (
        /* VASP Entity Directory Table */
        <div className="bento-card overflow-hidden">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-100 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="p-4 pl-5">VASP Entity Name</th>
                <th className="p-4">Classification</th>
                <th className="p-4">Jurisdiction / Reg.</th>
                <th className="p-4">Cluster Signatures</th>
                <th className="p-4 pr-5">Compliance Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vaspDirectory.map((v, i) => (
                <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-4 pl-5 font-bold text-slate-900">{v.name}</td>
                  <td className="p-4 text-slate-500">{v.type}</td>
                  <td className="p-4 text-slate-800">{v.jurisdiction}</td>
                  <td className="p-4 font-code text-[12px] text-slate-600">{v.clusterCount}</td>
                  <td className="p-4 pr-5">
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                      v.riskRating.includes('Blocked') ? 'bg-red-50 text-red-700' : 'bg-blue-50 text-blue-800'
                    }`}>
                      {v.riskRating}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
