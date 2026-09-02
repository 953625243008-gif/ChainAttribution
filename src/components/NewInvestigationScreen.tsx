import React, { useState } from 'react';
import { BlockchainNetwork, PriorityLevel, CaseInvestigation, UserProfile } from '../types';
import { samplePresetInvestigations } from '../data/mockData';

interface NewInvestigationScreenProps {
  user?: UserProfile;
  onCancel: () => void;
  onStartTrace: (newCase: Partial<CaseInvestigation>) => void;
}

export const NewInvestigationScreen: React.FC<NewInvestigationScreenProps> = ({
  user,
  onCancel,
  onStartTrace
}) => {
  const [caseTitle, setCaseTitle] = useState('OP-2023-A77-B');
  const [priority, setPriority] = useState<PriorityLevel>('low');
  const [network, setNetwork] = useState<BlockchainNetwork | ''>('');
  const [walletAddress, setWalletAddress] = useState('');
  const [description, setDescription] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleApplyPreset = (preset: typeof samplePresetInvestigations[0]) => {
    setCaseTitle(preset.referenceId);
    setNetwork(preset.network);
    setWalletAddress(preset.targetAddress);
    setPriority(preset.priority);
    setDescription(preset.notes);
    setErrors({});
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const filesArr = Array.from(e.dataTransfer.files);
      setUploadedFiles(prev => [...prev, ...filesArr]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArr = Array.from(e.target.files);
      setUploadedFiles(prev => [...prev, ...filesArr]);
    }
  };

  const handleSubmit = (e: React.FormEvent, isDraft = false) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!caseTitle.trim()) {
      newErrors.caseTitle = 'Case Title / Reference ID is required';
    }
    if (!network) {
      newErrors.network = 'Please select a blockchain network';
    }
    if (!walletAddress.trim()) {
      newErrors.walletAddress = 'Target wallet address or TXID is required';
    }

    if (Object.keys(newErrors).length > 0 && !isDraft) {
      setErrors(newErrors);
      return;
    }

    onStartTrace({
      caseName: caseTitle.trim() || 'Untitled Investigation',
      referenceId: caseTitle.trim() || `CASE-${Date.now().toString().slice(-4)}`,
      network: (network || 'BTC') as BlockchainNetwork,
      targetAddress: walletAddress.trim() || '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
      priority,
      notes: description,
      status: isDraft ? 'Under Review' : 'In Progress',
      attachments: uploadedFiles.map(f => ({
        name: f.name,
        size: `${(f.size / 1024).toFixed(1)} KB`,
        type: f.type || 'document'
      }))
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      {/* Breadcrumbs & Page Header */}
      <div className="mb-6">
        <nav className="flex items-center space-x-2 text-slate-500 text-[12px] mb-2">
          <button 
            onClick={onCancel}
            className="hover:text-slate-900 transition-colors cursor-pointer"
          >
            Cases
          </button>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="text-slate-900 font-semibold">New Investigation</span>
        </nav>
        <h1 className="text-[28px] font-bold text-slate-900 tracking-tight leading-tight">
          Initiate Trace
        </h1>
        <p className="text-[13px] text-slate-500 mt-1">
          Configure parameters for a new blockchain forensic trace.
        </p>
      </div>

      {/* Preset Fast-Loader Bar */}
      <div className="mb-6 bg-slate-50 border border-slate-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] shadow-xs">
        <div className="flex items-center gap-2 text-slate-900 font-semibold">
          <span className="material-symbols-outlined text-[18px] text-slate-900">bolt</span>
          <span>Sample Intelligence Presets:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {samplePresetInvestigations.map(p => (
            <button
              key={p.referenceId}
              type="button"
              onClick={() => handleApplyPreset(p)}
              className="px-3 py-1 bg-white hover:bg-slate-900 hover:text-white text-slate-800 border border-slate-200 rounded-xl text-[11px] font-medium transition-all shadow-xs cursor-pointer"
            >
              {p.referenceId}
            </button>
          ))}
        </div>
      </div>

      {/* Main Form Card */}
      <div className="bento-card p-8 bg-white">
        <form onSubmit={e => handleSubmit(e, false)} className="space-y-8">
          {/* Section 1: Investigation Details */}
          <div>
            <h3 className="text-[18px] font-bold text-slate-900 border-b border-slate-100 pb-3 mb-5">
              Investigation Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="col-span-1 md:col-span-2">
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5" htmlFor="case-title">
                  Case Title / Reference ID <span className="text-red-600">*</span>
                </label>
                <input
                  id="case-title"
                  type="text"
                  value={caseTitle}
                  onChange={e => {
                    setCaseTitle(e.target.value);
                    if (errors.caseTitle) setErrors(prev => ({ ...prev, caseTitle: '' }));
                  }}
                  placeholder="e.g. OP-2023-A77-B"
                  className={`block w-full rounded-xl border ${
                    errors.caseTitle ? 'border-red-500 bg-red-50/30' : 'border-slate-200'
                  } bg-slate-50 text-slate-900 shadow-xs focus:bg-white focus:border-slate-900 text-[13px] py-2.5 px-3.5 outline-none`}
                />
                {errors.caseTitle && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.caseTitle}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5" htmlFor="priority">
                  Priority Level
                </label>
                <select
                  id="priority"
                  value={priority}
                  onChange={e => setPriority(e.target.value as PriorityLevel)}
                  className="block w-full rounded-xl border border-slate-200 bg-slate-50 text-slate-900 shadow-xs focus:bg-white focus:border-slate-900 text-[13px] py-2.5 px-3.5 outline-none"
                >
                  <option value="low">Low (Standard)</option>
                  <option value="medium">Medium</option>
                  <option value="high">High (Expedited)</option>
                  <option value="critical">Critical (Immediate)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5" htmlFor="analyst">
                  Assigned Analyst
                </label>
                <input
                  id="analyst"
                  type="text"
                  readOnly
                  value={user?.name || 'Current User (Auto)'}
                  className="block w-full rounded-xl border border-slate-200 bg-slate-100/70 text-slate-700 font-medium shadow-xs text-[13px] py-2.5 px-3.5 outline-none cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Target Parameters */}
          <div>
            <h3 className="text-[18px] font-bold text-slate-900 border-b border-slate-100 pb-3 mb-5">
              Target Parameters
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5" htmlFor="network">
                  Blockchain Network <span className="text-red-600">*</span>
                </label>
                <select
                  id="network"
                  value={network}
                  onChange={e => {
                    setNetwork(e.target.value as BlockchainNetwork);
                    if (errors.network) setErrors(prev => ({ ...prev, network: '' }));
                  }}
                  className={`block w-full max-w-sm rounded-xl border ${
                    errors.network ? 'border-red-500 bg-red-50/30' : 'border-slate-200'
                  } bg-slate-50 text-slate-900 shadow-xs focus:bg-white focus:border-slate-900 text-[13px] py-2.5 px-3.5 outline-none`}
                >
                  <option value="" disabled>Select a network...</option>
                  <option value="BTC">Bitcoin (BTC)</option>
                  <option value="ETH">Ethereum (ETH)</option>
                  <option value="SOL">Solana (SOL)</option>
                  <option value="TRX">Tron (TRX)</option>
                  <option value="BSC">Binance Smart Chain (BSC)</option>
                </select>
                {errors.network && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.network}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5" htmlFor="wallet-address">
                  Target Wallet Address or TXID <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <input
                    id="wallet-address"
                    type="text"
                    autoComplete="off"
                    value={walletAddress}
                    onChange={e => {
                      setWalletAddress(e.target.value);
                      if (errors.walletAddress) setErrors(prev => ({ ...prev, walletAddress: '' }));
                    }}
                    placeholder="0x..."
                    className={`block w-full rounded-xl border font-code text-[13px] ${
                      errors.walletAddress ? 'border-red-500 bg-red-50/30' : 'border-slate-200'
                    } bg-slate-50 text-slate-900 shadow-xs focus:bg-white focus:border-slate-900 py-2.5 pl-3.5 pr-10 outline-none`}
                  />
                  <span className="material-symbols-outlined absolute right-3.5 top-3 text-slate-400 text-[18px] pointer-events-none">
                    account_balance_wallet
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-1.5">
                  Enter a single address or transaction hash to serve as the root node for the trace graph.
                </p>
                {errors.walletAddress && (
                  <p className="text-[11px] text-red-600 mt-1">{errors.walletAddress}</p>
                )}
              </div>
            </div>
          </div>

          {/* Section 3: Context & Evidence */}
          <div>
            <h3 className="text-[18px] font-bold text-slate-900 border-b border-slate-100 pb-3 mb-5">
              Context &amp; Evidence
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5" htmlFor="description">
                  Initial Notes / Hypotheses
                </label>
                <textarea
                  id="description"
                  rows={4}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Describe the known context, suspected actors, or specific tracing goals..."
                  className="block w-full rounded-xl border border-slate-200 bg-slate-50 text-slate-900 shadow-xs focus:bg-white focus:border-slate-900 text-[13px] py-2.5 px-3.5 resize-y outline-none"
                />
              </div>

              <div>
                <span className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                  Supporting Documentation
                </span>
                <div
                  onDragOver={e => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={handleFileDrop}
                  className={`mt-1 flex justify-center px-6 pt-5 pb-6 border-2 ${
                    isDragging ? 'border-slate-900 bg-slate-100' : 'border-slate-200 border-dashed bg-slate-50'
                  } rounded-2xl hover:bg-slate-100 transition-colors cursor-pointer relative`}
                >
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="space-y-1 text-center pointer-events-none">
                    <span className="material-symbols-outlined text-slate-400 text-[32px] mx-auto">
                      upload_file
                    </span>
                    <div className="flex text-[13px] text-slate-600 justify-center">
                      <span className="relative font-semibold text-slate-900 underline">
                        Upload a file
                      </span>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      CSV, PDF, TXT up to 10MB
                    </p>
                  </div>
                </div>

                {/* Uploaded Files List */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {uploadedFiles.map((file, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2.5 bg-slate-50 rounded-xl border border-slate-200/80 text-[12px]"
                      >
                        <div className="flex items-center gap-2">
                          <span className="material-symbols-outlined text-[16px] text-slate-500">
                            description
                          </span>
                          <span className="font-medium text-slate-900 truncate max-w-xs">{file.name}</span>
                          <span className="text-[10px] text-slate-400">({(file.size / 1024).toFixed(1)} KB)</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setUploadedFiles(prev => prev.filter((_, i) => i !== idx))}
                          className="text-red-600 hover:underline text-[11px] font-medium cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-6 flex items-center justify-end space-x-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2.5 bg-slate-100 text-slate-700 text-[12px] font-bold uppercase tracking-wider rounded-xl hover:bg-slate-200 transition-colors border border-slate-200 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={e => handleSubmit(e, true)}
              className="px-4 py-2.5 bg-slate-600 text-white text-[12px] font-bold uppercase tracking-wider rounded-xl hover:bg-slate-700 transition-colors cursor-pointer"
            >
              Save as Draft
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-slate-900 text-white text-[12px] font-bold uppercase tracking-wider rounded-xl hover:bg-slate-800 transition-all shadow-xs flex items-center space-x-1.5 active:scale-[0.98] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">play_arrow</span>
              <span>Start Trace</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
