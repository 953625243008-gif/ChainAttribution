import React, { useState } from 'react';
import { CaseInvestigation, CaseStatus, PriorityLevel, UserProfile, OffChainEvidence } from '../types';
import { availableInvestigators } from '../data/mockData';

interface CaseDetailsModalProps {
  caseData: CaseInvestigation;
  currentUser: UserProfile;
  onClose: () => void;
  onUpdateCase: (updatedCase: CaseInvestigation) => void;
  onOpenTrace: () => void;
  onOpenSubpoena?: () => void;
}

export const CaseDetailsModal: React.FC<CaseDetailsModalProps> = ({
  caseData,
  currentUser,
  onClose,
  onUpdateCase,
  onOpenTrace,
  onOpenSubpoena
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'notes' | 'evidence'>('overview');
  const [status, setStatus] = useState<CaseStatus>(caseData.status);
  const [priority, setPriority] = useState<PriorityLevel>(caseData.priority);
  const [assignedAnalyst, setAssignedAnalyst] = useState<string>(caseData.assignedAnalyst);
  const [newNoteContent, setNewNoteContent] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [evidenceFiles, setEvidenceFiles] = useState<OffChainEvidence[]>(caseData.attachments || []);
  const [showAddEvidence, setShowAddEvidence] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [newFileCategory, setNewFileCategory] = useState<OffChainEvidence['fileCategory']>('warrant');
  const [newFileNotes, setNewFileNotes] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveOverview = () => {
    const updated: CaseInvestigation = {
      ...caseData,
      status,
      priority,
      assignedAnalyst,
      lastUpdated: 'Just now'
    };
    onUpdateCase(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteContent.trim()) return;

    const newNote = {
      id: `note-${Date.now()}`,
      authorName: currentUser.name,
      authorBadge: currentUser.badgeId,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC',
      content: newNoteContent.trim(),
      type: 'note' as const
    };

    const updatedNotes = [...(caseData.timelineNotes || []), newNote];
    const updated: CaseInvestigation = {
      ...caseData,
      timelineNotes: updatedNotes,
      lastUpdated: 'Just now'
    };
    onUpdateCase(updated);
    setNewNoteContent('');
    setIsAddingNote(false);
  };

  const handleAddEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName.trim()) return;

    const newEvidence: OffChainEvidence = {
      id: `ev-${Date.now()}`,
      name: newFileName.trim().endsWith('.pdf') ? newFileName.trim() : `${newFileName.trim()}.pdf`,
      size: `${(Math.random() * 2 + 0.5).toFixed(1)} MB`,
      type: 'application/pdf',
      uploadDate: new Date().toISOString().replace('T', ' ').substring(0, 16) + ' UTC',
      uploadedBy: currentUser.name,
      fileCategory: newFileCategory,
      notes: newFileNotes.trim() || 'Off-chain evidentiary document'
    };

    const updatedAttachments = [...evidenceFiles, newEvidence];
    setEvidenceFiles(updatedAttachments);
    const updated: CaseInvestigation = {
      ...caseData,
      attachments: updatedAttachments,
      lastUpdated: 'Just now'
    };
    onUpdateCase(updated);
    setNewFileName('');
    setNewFileNotes('');
    setShowAddEvidence(false);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
      <div className="bg-white rounded-3xl border border-slate-200 max-w-3xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold tracking-wider uppercase text-slate-400 font-code">
                {caseData.referenceId}
              </span>
              <span className="bg-slate-800 text-slate-200 px-2.5 py-0.5 rounded-full text-[11px] font-semibold">
                {caseData.network}
              </span>
            </div>
            <h2 className="text-[20px] font-bold text-white tracking-tight mt-0.5">
              {caseData.caseName}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-6 px-6 border-b border-slate-200 bg-slate-50/50 text-[13px] font-semibold">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 flex items-center gap-2 border-b-2 cursor-pointer transition-colors ${
              activeTab === 'overview'
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">info</span>
            <span>Case Overview &amp; Assignment</span>
          </button>

          <button
            onClick={() => setActiveTab('notes')}
            className={`py-3 flex items-center gap-2 border-b-2 cursor-pointer transition-colors ${
              activeTab === 'notes'
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">history_edu</span>
            <span>Timeline Notes ({(caseData.timelineNotes || []).length})</span>
          </button>

          <button
            onClick={() => setActiveTab('evidence')}
            className={`py-3 flex items-center gap-2 border-b-2 cursor-pointer transition-colors ${
              activeTab === 'evidence'
                ? 'border-slate-900 text-slate-900'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">inventory_2</span>
            <span>Off-Chain Evidence Vault ({evidenceFiles.length})</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-[13px]">
          {savedSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-[12px] flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px] text-emerald-600">check_circle</span>
              <span className="font-semibold">Case attributes updated successfully.</span>
            </div>
          )}

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Status selector */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Investigation Status
                  </label>
                  <select
                    value={status}
                    onChange={e => setStatus(e.target.value as CaseStatus)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-slate-900 outline-none focus:border-slate-900"
                  >
                    <option value="Triage">Triage</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Subpoena Issued">Subpoena Issued</option>
                    <option value="Asset Frozen">Asset Frozen</option>
                    <option value="Complete">Complete</option>
                    <option value="Flagged">Flagged</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                {/* Priority Selector */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Priority Tier
                  </label>
                  <select
                    value={priority}
                    onChange={e => setPriority(e.target.value as PriorityLevel)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-slate-900 outline-none focus:border-slate-900"
                  >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                    <option value="critical">Critical Priority</option>
                  </select>
                </div>

                {/* Assigned Analyst */}
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Assigned Lead Analyst
                  </label>
                  <select
                    value={assignedAnalyst}
                    onChange={e => setAssignedAnalyst(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-slate-900 outline-none focus:border-slate-900"
                  >
                    {availableInvestigators.map(inv => (
                      <option key={inv.badgeId} value={inv.name}>
                        {inv.name} ({inv.agency})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Target Address Card */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  Target Root Wallet &amp; Attribution
                </div>
                <div className="font-code text-[13px] font-bold text-slate-900 break-all">
                  {caseData.targetAddress}
                </div>
                <div className="text-[12px] text-slate-600 flex items-center gap-2 pt-1">
                  <span>Attributed VASP:</span>
                  <span className="font-bold text-slate-900 bg-white border border-slate-200 px-2 py-0.5 rounded-md">
                    {caseData.attribution.vaspName}
                  </span>
                  <span className="text-emerald-700 font-bold">
                    ({caseData.attribution.confidenceScore}% {caseData.attribution.confidenceLevel})
                  </span>
                </div>
              </div>

              {/* Summary Notes */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Case Hypothesis &amp; Lead Narrative
                </label>
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-700 leading-relaxed">
                  {caseData.notes}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                <button
                  onClick={handleSaveOverview}
                  className="px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-[12px] hover:bg-slate-800 transition-all cursor-pointer shadow-xs"
                >
                  Save Status &amp; Assignment
                </button>

                <div className="flex items-center gap-2">
                  {onOpenSubpoena && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenSubpoena();
                      }}
                      className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl text-[12px] hover:bg-slate-100 transition-all cursor-pointer"
                    >
                      Draft Subpoena
                    </button>
                  )}
                  <button
                    onClick={() => {
                      onClose();
                      onOpenTrace();
                    }}
                    className="px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-xl text-[12px] hover:bg-emerald-500 transition-all cursor-pointer shadow-xs flex items-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[16px]">account_tree</span>
                    <span>Launch Trace Canvas</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TIMELINE NOTES */}
          {activeTab === 'notes' && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <h4 className="text-[13px] font-bold uppercase tracking-wider text-slate-500">
                  Case Activity Log &amp; Officer Notes
                </h4>
                {!isAddingNote && (
                  <button
                    onClick={() => setIsAddingNote(true)}
                    className="px-3 py-1.5 bg-slate-900 text-white font-semibold rounded-xl text-[12px] flex items-center gap-1 cursor-pointer hover:bg-slate-800"
                  >
                    <span className="material-symbols-outlined text-[15px]">add</span>
                    <span>Add Note</span>
                  </button>
                )}
              </div>

              {isAddingNote && (
                <form onSubmit={handleAddNote} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                  <div className="text-[12px] font-bold text-slate-900">New Timeline Entry</div>
                  <textarea
                    rows={3}
                    value={newNoteContent}
                    onChange={e => setNewNoteContent(e.target.value)}
                    placeholder="Enter factual observations, subpoenas served, or KYC response details..."
                    className="w-full p-3 bg-white border border-slate-200 rounded-xl text-[13px] outline-none focus:border-slate-900"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddingNote(false)}
                      className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-[12px] font-semibold text-slate-600 hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-slate-900 text-white rounded-xl text-[12px] font-bold hover:bg-slate-800"
                    >
                      Publish Note
                    </button>
                  </div>
                </form>
              )}

              {/* Notes List */}
              <div className="space-y-3">
                {(caseData.timelineNotes || []).map(note => (
                  <div
                    key={note.id}
                    className="p-4 bg-slate-50/70 border border-slate-200/80 rounded-2xl space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-md bg-slate-900 text-white flex items-center justify-center text-[10px]">
                          {note.authorName[0]}
                        </span>
                        <span>{note.authorName}</span>
                        <span className="text-slate-400 font-mono">({note.authorBadge})</span>
                      </div>
                      <span className="text-slate-400 font-mono">{note.timestamp}</span>
                    </div>
                    <p className="text-slate-700 text-[12px] leading-relaxed pt-1">
                      {note.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: EVIDENCE VAULT */}
          {activeTab === 'evidence' && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-[13px] font-bold uppercase tracking-wider text-slate-500">
                    Off-Chain Evidentiary Vault
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Warrants, KYC response records, and bank receipts attached to case file.
                  </p>
                </div>
                {!showAddEvidence && (
                  <button
                    onClick={() => setShowAddEvidence(true)}
                    className="px-3 py-1.5 bg-slate-900 text-white font-semibold rounded-xl text-[12px] flex items-center gap-1 cursor-pointer hover:bg-slate-800"
                  >
                    <span className="material-symbols-outlined text-[15px]">upload_file</span>
                    <span>Upload Evidence</span>
                  </button>
                )}
              </div>

              {showAddEvidence && (
                <form onSubmit={handleAddEvidence} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                  <div className="text-[12px] font-bold text-slate-900">Attach New Evidence Document</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Document Name</label>
                      <input
                        type="text"
                        value={newFileName}
                        onChange={e => setNewFileName(e.target.value)}
                        placeholder="e.g. Kraken_KYC_Response_Log.pdf"
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-[12px] outline-none focus:border-slate-900"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Evidence Category</label>
                      <select
                        value={newFileCategory}
                        onChange={e => setNewFileCategory(e.target.value as any)}
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-[12px] outline-none focus:border-slate-900"
                      >
                        <option value="warrant">Court Search Warrant</option>
                        <option value="subpoena">18 U.S.C. Subpoena Demand</option>
                        <option value="kyc_log">VASP KYC Records</option>
                        <option value="bank_record">Bank &amp; Wire Logs</option>
                        <option value="forensic_pdf">Forensic Graph PDF</option>
                        <option value="other">Other Document</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Forensic Notes</label>
                    <input
                      type="text"
                      value={newFileNotes}
                      onChange={e => setNewFileNotes(e.target.value)}
                      placeholder="e.g. Contains verified IP logs and passport scans from VASP."
                      className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-[12px] outline-none focus:border-slate-900"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setShowAddEvidence(false)}
                      className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-[12px] font-semibold text-slate-600 hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 bg-slate-900 text-white rounded-xl text-[12px] font-bold hover:bg-slate-800"
                    >
                      Attach Document
                    </button>
                  </div>
                </form>
              )}

              {/* Evidence Files List */}
              <div className="space-y-3">
                {evidenceFiles.map(file => (
                  <div
                    key={file.id}
                    className="p-4 bg-slate-50/70 border border-slate-200/80 rounded-2xl flex items-center justify-between text-[12px]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-800 flex items-center justify-center flex-shrink-0">
                        <span className="material-symbols-outlined text-[20px]">description</span>
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-[13px] flex items-center gap-2">
                          <span>{file.name}</span>
                          <span className="text-[10px] font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md uppercase">
                            {file.fileCategory}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          {file.size} • Uploaded by {file.uploadedBy} on {file.uploadDate}
                        </div>
                        {file.notes && (
                          <div className="text-[11px] text-slate-600 mt-1 italic">
                            "{file.notes}"
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => alert(`Simulated downloading ${file.name} for evidence review.`)}
                      className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 rounded-xl hover:bg-slate-100 font-semibold text-[11px] flex items-center gap-1 shadow-xs cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[15px]">download</span>
                      <span>Download</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
