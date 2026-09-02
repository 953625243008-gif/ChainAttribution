import React, { useState } from 'react';
import { CaseInvestigation, UserProfile } from '../types';

interface ReportsScreenProps {
  cases: CaseInvestigation[];
  activeCase: CaseInvestigation;
  user: UserProfile;
  onSelectCase: (caseItem: CaseInvestigation) => void;
}

export const ReportsScreen: React.FC<ReportsScreenProps> = ({
  cases,
  activeCase,
  user,
  onSelectCase
}) => {
  const [selectedCaseId, setSelectedCaseId] = useState(activeCase.id);
  const currentCase = cases.find(c => c.id === selectedCaseId) || activeCase;
  const [reportFormat, setReportFormat] = useState<'dossier' | 'subpoena'>('dossier');
  const [isPrinting, setIsPrinting] = useState(false);
  const [copiedSubpoena, setCopiedSubpoena] = useState(false);

  const handlePrint = () => {
    setIsPrinting(true);
    setTimeout(() => {
      window.print();
      setIsPrinting(false);
    }, 200);
  };

  const subpoenaText = `UNITED STATES DISTRICT COURT // GRAND JURY SUBPOENA DEMAND
PURSUANT TO 18 U.S.C. § 2703(c)(2) & MLAT INTERNATIONAL ASSISTANCE

TO: LEGAL COMPLIANCE INTAKE, ${currentCase.attribution.vaspName.toUpperCase()}
JURISDICTION: ${currentCase.attribution.subpoenaJurisdiction}
COMPLIANCE INTAKE: ${currentCase.attribution.complianceEmail}

RE: LAW ENFORCEMENT FREEZE & SUBSCRIBER IDENTIFICATION DEMAND
CASE REFERENCE ID: ${currentCase.referenceId}
TITLE: ${currentCase.caseName}
INVESTIGATING SPECIAL AGENT: ${user.name} (Badge #${user.badgeId}, ${user.agency})
DATE: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

1. MANDATORY TRANSACTION & SUBSCRIBER DISCLOSURE:
You are hereby commanded to provide all subscriber identification, KYC passports/IDs, phone numbers, IP login records, and bank wiring withdrawal receipts for the following target deposit wallet address and clustering nexus:

TARGET DEPOSIT CLUSTER TAG: ${currentCase.attribution.destinationWalletTag}
BLOCKCHAIN NETWORK: ${currentCase.network}
ATTRIBUTION CONFIDENCE: ${currentCase.attribution.confidenceScore}% (${currentCase.attribution.confidenceLevel})
ASSOCIATED CLUSTER NODES: ${currentCase.attribution.clusterSize} Member Wallets

2. SCIENTIFIC HEURISTICS APPLIED:
${currentCase.attribution.heuristicsUsed.map(h => `• ${h}`).join('\n')}

3. FinCEN STATUTORY NON-DISCLOSURE ORDER (18 U.S.C. § 2705(b)):
You are strictly commanded NOT to notify the account holder or any third party of this subpoena demand.

ATTESTED UNDER OFFICIAL OATH & FINCEN SEAL:
Special Agent: ${user.name} (${user.clearanceLevel})
SHA-256 Attestation Hash: 8b73a2109cf921384029410cb234918239014912049182390128491024
`;

  const handleCopySubpoena = () => {
    navigator.clipboard.writeText(subpoenaText);
    setCopiedSubpoena(true);
    setTimeout(() => setCopiedSubpoena(false), 2500);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      {/* Header with Case Selector and Print action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print">
        <div>
          <h1 className="text-[28px] font-bold text-slate-900 tracking-tight">
            Evidentiary Dossiers &amp; Subpoenas
          </h1>
          <p className="text-[13px] text-slate-500 mt-0.5">
            Court-admissible blockchain transaction analysis &amp; 18 U.S.C. statutory subpoena packages.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Format selector */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-[12px] font-bold">
            <button
              onClick={() => setReportFormat('dossier')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                reportFormat === 'dossier' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Forensic Dossier
            </button>
            <button
              onClick={() => setReportFormat('subpoena')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                reportFormat === 'subpoena' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              18 U.S.C. Subpoena
            </button>
          </div>

          <select
            value={selectedCaseId}
            onChange={e => {
              setSelectedCaseId(e.target.value);
              const found = cases.find(c => c.id === e.target.value);
              if (found) onSelectCase(found);
            }}
            className="bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-[13px] font-medium outline-none shadow-xs focus:border-slate-900 cursor-pointer"
          >
            {cases.map(c => (
              <option key={c.id} value={c.id}>
                {c.referenceId} - {c.caseName}
              </option>
            ))}
          </select>

          {reportFormat === 'dossier' ? (
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl text-[13px] font-semibold hover:bg-slate-800 active:scale-[0.98] transition-all shadow-xs cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">print</span>
              <span>Print Dossier</span>
            </button>
          ) : (
            <button
              onClick={handleCopySubpoena}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 text-white rounded-xl text-[13px] font-semibold hover:bg-slate-800 active:scale-[0.98] transition-all shadow-xs cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">content_copy</span>
              <span>{copiedSubpoena ? 'Copied!' : 'Copy Demand'}</span>
            </button>
          )}
        </div>
      </div>

      {/* FORMAT 1: FORENSIC DOSSIER */}
      {reportFormat === 'dossier' && (
        <div className="bento-card p-10 space-y-8 text-slate-900 printable-report bg-white">
          {/* Document Header with Security Seal */}
          <div className="border-b-2 border-slate-900 pb-6 flex justify-between items-start">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <span className="material-symbols-outlined text-[30px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  security
                </span>
              </div>
              <div>
                <div className="text-[20px] font-bold tracking-tight text-slate-900 uppercase">
                  ChainAttribution Forensic Intelligence Dossier
                </div>
                <div className="text-[12px] font-semibold text-slate-500 tracking-wider uppercase">
                  Federal Evidentiary Blockchain Attribution Dossier // 18 U.S.C. 1030
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Generated by FinCEN Cryptographic Tracing Engine • Investigator: {user.name} ({user.agency}, Badge #{user.badgeId})
                </div>
              </div>
            </div>

            <div className="text-right font-code text-[11px] space-y-0.5 text-slate-600">
              <div><strong>CASE REF:</strong> {currentCase.referenceId}</div>
              <div><strong>DATE:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
              <div><strong>STATUS:</strong> {currentCase.status.toUpperCase()}</div>
              <div className="text-emerald-700 font-bold">CLEARANCE: SECRET // NOFORN</div>
            </div>
          </div>

          {/* Section 1: Executive Summary & Risk Rating */}
          <div className="space-y-3">
            <h3 className="text-[13px] font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1.5">
              1. Executive Forensic Summary &amp; Risk Rating
            </h3>
            <p className="text-[13px] text-slate-800 leading-relaxed">
              Forensic analysis conducted on root blockchain address <span className="font-code font-bold bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200/60">{currentCase.targetAddress}</span> on the <span className="font-bold">{currentCase.network}</span> network confirms multi-hop illicit asset movement with a high-confidence direct convergence into <span className="font-bold">{currentCase.attribution.vaspName}</span> ({currentCase.attribution.vaspType}).
            </p>

            {currentCase.riskBreakdown && (
              <div className="grid grid-cols-4 gap-3 bg-slate-50 border border-slate-200 p-4 rounded-xl text-[12px]">
                <div>
                  <div className="text-slate-400 uppercase font-bold text-[10px]">Threat Index</div>
                  <div className="font-bold text-[16px] text-slate-900">{currentCase.riskBreakdown.overallScore}/100</div>
                </div>
                <div>
                  <div className="text-slate-400 uppercase font-bold text-[10px]">Risk Tier</div>
                  <div className="font-bold text-[16px] text-red-600 uppercase">{currentCase.riskBreakdown.riskTier}</div>
                </div>
                <div>
                  <div className="text-slate-400 uppercase font-bold text-[10px]">Mixer Exposure</div>
                  <div className="font-bold text-[16px] text-slate-900">{currentCase.riskBreakdown.mixerExposurePct}%</div>
                </div>
                <div>
                  <div className="text-slate-400 uppercase font-bold text-[10px]">OFAC Sanction Status</div>
                  <div className="font-bold text-[16px] text-red-600">{currentCase.riskBreakdown.ofacStatus ? 'MATCHED' : 'CLEAR'}</div>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Attribution Findings */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Attributed Destination Entity</span>
              <span className="text-[18px] font-bold text-slate-900 mt-1 block">{currentCase.attribution.vaspName}</span>
              <span className="text-[11px] text-slate-500 block">{currentCase.attribution.vaspType}</span>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Attribution Confidence</span>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[22px] font-bold text-emerald-700">{currentCase.attribution.confidenceScore}%</span>
                <span className="text-[11px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full uppercase">
                  {currentCase.attribution.confidenceLevel}
                </span>
              </div>
              <span className="text-[11px] text-slate-500 block mt-0.5">Heuristic UTXO Cluster Mapping</span>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Cluster Identifiers</span>
              <span className="text-[12px] font-code font-semibold text-slate-900 block mt-1">{currentCase.attribution.destinationWalletTag}</span>
              <span className="text-[11px] text-slate-500 block">{currentCase.attribution.clusterSize} Connected Deposit Addresses</span>
            </div>
          </div>

          {/* Section 3: Scientific Attribution Heuristics */}
          <div>
            <h3 className="text-[13px] font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1.5 mb-3">
              2. Forensic Attribution Heuristics &amp; Citations
            </h3>
            <div className="space-y-2 text-[12px]">
              {currentCase.attribution.heuristicsUsed.map((h, i) => (
                <div key={i} className="flex items-start gap-2 p-2 bg-slate-50 border border-slate-200 rounded-xl">
                  <span className="w-5 h-5 rounded-md bg-slate-900 text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-slate-800 font-medium">{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Detailed Transfer Hops Audit */}
          <div>
            <h3 className="text-[13px] font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200 pb-1.5 mb-3">
              3. Chronological Transfer Hop Breakdown
            </h3>
            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <table className="w-full text-left border-collapse text-[12px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-600 uppercase text-[11px]">
                    <th className="p-3 pl-4">Time</th>
                    <th className="p-3">From Address</th>
                    <th className="p-3">To Address / Entity</th>
                    <th className="p-3">Amount ({currentCase.network})</th>
                    <th className="p-3 pr-4">Classification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentCase.hops.map(hop => (
                    <tr key={hop.id} className={hop.isMixer ? 'bg-red-50/40' : 'hover:bg-slate-50/50'}>
                      <td className="p-3 pl-4 font-medium whitespace-nowrap text-slate-600">{hop.time}</td>
                      <td className="p-3 font-code text-[11px] text-slate-700">{hop.fromAddress.slice(0, 12)}...</td>
                      <td className="p-3 font-code text-[11px] font-semibold text-slate-900">
                        {hop.displayAddress}
                      </td>
                      <td className="p-3 font-bold font-code text-slate-900">{hop.amount.toFixed(2)}</td>
                      <td className="p-3 pr-4">
                        {hop.isMixer ? (
                          <span className="text-red-700 font-bold">High Anonymity Mixer</span>
                        ) : hop.isVASP ? (
                          <span className="text-emerald-700 font-bold">VASP Custodian Deposit</span>
                        ) : (
                          <span className="text-slate-500">Intermediary Transfer</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 5: Evidentiary Signature */}
          <div className="pt-6 border-t border-slate-200 flex justify-between items-end text-[11px] text-slate-500">
            <div>
              <div><strong>Investigating Officer:</strong> {user.name} ({user.agency})</div>
              <div><strong>Cryptographic Hash:</strong> SHA-256: 9b8c2f1e4a3d7b8c847120491823901a...</div>
            </div>
            <div className="border-t border-slate-900 pt-1.5 px-8 text-center">
              <div className="font-bold text-slate-900">Official Evidentiary Attestation</div>
              <div className="text-[10px]">Verified FinCEN Cryptographic Signature</div>
            </div>
          </div>
        </div>
      )}

      {/* FORMAT 2: 18 U.S.C. SUBPOENA DEMAND */}
      {reportFormat === 'subpoena' && (
        <div className="bento-card p-10 space-y-6 text-slate-900 printable-report bg-white">
          <div className="flex items-center justify-between border-b-2 border-slate-900 pb-4">
            <div>
              <h2 className="text-[18px] font-bold text-slate-900 uppercase">
                Grand Jury 18 U.S.C. § 2703(c)(2) Statutory Subpoena Demand
              </h2>
              <div className="text-[12px] text-slate-500 font-mono">
                Jurisdiction: {currentCase.attribution.subpoenaJurisdiction} • Intake: {currentCase.attribution.complianceEmail}
              </div>
            </div>
            <button
              onClick={handleCopySubpoena}
              className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[12px] font-bold flex items-center gap-1.5 no-print cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">content_copy</span>
              <span>{copiedSubpoena ? 'Copied' : 'Copy Subpoena Text'}</span>
            </button>
          </div>

          <pre className="p-6 bg-slate-950 text-slate-200 font-mono text-[12px] leading-relaxed rounded-2xl overflow-x-auto whitespace-pre-wrap border border-slate-800">
            {subpoenaText}
          </pre>
        </div>
      )}
    </div>
  );
};
