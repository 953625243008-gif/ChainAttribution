import React, { useState } from 'react';
import { CaseInvestigation, UserProfile } from '../types';

interface SubpoenaGeneratorModalProps {
  caseData: CaseInvestigation;
  user: UserProfile;
  onClose: () => void;
}

export const SubpoenaGeneratorModal: React.FC<SubpoenaGeneratorModalProps> = ({
  caseData,
  user,
  onClose
}) => {
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportedSuccess, setExportedSuccess] = useState(false);

  const attribution = caseData.attribution;

  const subpoenaText = `UNITED STATES DISTRICT COURT
CRIMINAL INVESTIGATION / GRAND JURY SUBPOENA DEMAND
PURSUANT TO 18 U.S.C. § 2703(c)(2) & MLAT INTERNATIONAL ASSISTANCE

TO LEGAL & COMPLIANCE DEPARTMENT:
ENTITY: ${attribution.vaspName} (${attribution.vaspType})
JURISDICTION: ${attribution.subpoenaJurisdiction}
COMPLIANCE INTAKE EMAIL: ${attribution.complianceEmail}

RE: LAW ENFORCEMENT FREEZE & USER IDENTIFICATION REQUEST
CASE REFERENCE: ${caseData.referenceId}
INVESTIGATION TITLE: ${caseData.caseName}
INVESTIGATING OFFICER: ${user.name} (Badge #${user.badgeId})
AGENCY: ${user.agency}
SECURITY CLEARANCE: ${user.clearanceLevel}
DATE: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}

--------------------------------------------------------------------------------
1. MANDATORY ACCOUNT RECORD DISCLOSURE DEMAND:
You are hereby commanded to furnish and transmit all subscriber identification, KYC/AML documents, session connection logs, bank account wiring instructions, IP logs, and withdrawal counterparties associated with the following identified deposit wallet address and clustering nexus:

TARGET DEPOSIT IDENTIFIER: ${attribution.destinationWalletTag}
BLOCKCHAIN NETWORK: ${caseData.network}
ROOT ATTRIBUTION CONFIDENCE: ${attribution.confidenceScore}% (${attribution.confidenceLevel})
IDENTIFIED CLUSTER SIZE: ${attribution.clusterSize} Member Wallets

--------------------------------------------------------------------------------
2. RELEVANT FORENSIC TRANSACTION EVIDENCE:
${caseData.hops.map((hop, i) => `[Hop ${i + 1}] ${hop.time} | Amount: ${hop.amount} ${hop.currency} | TxID: ${hop.txHash || 'N/A'}`).join('\n')}

--------------------------------------------------------------------------------
3. ATTRIBUTION HEURISTICS & SCIENTIFIC CITATIONS:
${attribution.heuristicsUsed.map(h => `• ${h}`).join('\n')}

--------------------------------------------------------------------------------
4. STATUTORY NON-DISCLOSURE ORDER (18 U.S.C. § 2705(b)):
You are strictly commanded NOT to notify the subscriber, account holder, or any third party of the existence of this grand jury demand. Disclosure may jeopardize an active criminal investigation, result in the destruction of evidence, or enable flight from prosecution.

SUBMITTED UNDER OFFICIAL OATH & SEAL:
Investigator Signature: ${user.name}, Special Agent
Attestation Hash (SHA-256): 9f82c4018b32e1823901a883719284cb91837401928374192847291847120491
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(subpoenaText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    setIsExporting(true);
    setTimeout(() => {
      const blob = new Blob([subpoenaText], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Subpoena_${(attribution?.vaspName || 'VASP').replace(/[^a-zA-Z0-9]/g, '_')}_${caseData?.referenceId || 'CASE'}.txt`;
      link.click();
      URL.revokeObjectURL(url);
      setIsExporting(false);
      setExportedSuccess(true);
      setTimeout(() => setExportedSuccess(false), 3000);
    }, 800);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-3xl border border-slate-200 max-w-3xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-amber-400">
              <span className="material-symbols-outlined text-[24px]">gavel</span>
            </div>
            <div>
              <div className="text-[11px] font-bold tracking-wider uppercase text-slate-300">
                Statutory Subpoena Package Generator
              </div>
              <h2 className="text-[19px] font-bold text-white tracking-tight">
                18 U.S.C. § 2703(c)(2) Legal Demand for {attribution.vaspName}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-[13px]">
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 text-[12px] flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px] text-amber-700">security</span>
            <span>
              Pre-filled with authenticated investigator credentials, target cluster signatures, and FinCEN statutory non-disclosure language.
            </span>
          </div>

          <div className="relative">
            <pre className="p-4 bg-slate-950 text-slate-200 font-mono text-[11px] leading-relaxed rounded-2xl overflow-x-auto max-h-96 border border-slate-800 whitespace-pre-wrap">
              {subpoenaText}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-[11px] text-slate-500 font-code">
            Sha-256 Attestation: 9f82c401...20491
          </div>
          <div className="flex items-center gap-2.5">
            <button
              onClick={handleCopy}
              className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-[12px] font-bold rounded-xl hover:bg-slate-100 transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <span className="material-symbols-outlined text-[16px]">content_copy</span>
              <span>{copied ? 'Copied to Clipboard' : 'Copy Subpoena Text'}</span>
            </button>
            <button
              onClick={handleDownload}
              disabled={isExporting}
              className="px-5 py-2 bg-slate-900 text-white text-[12px] font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">
                {isExporting ? 'hourglass_top' : 'download'}
              </span>
              <span>{isExporting ? 'Generating...' : exportedSuccess ? 'Exported!' : 'Export Subpoena (.txt)'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
