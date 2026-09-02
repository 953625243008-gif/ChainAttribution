import React, { useState, useRef, useEffect } from 'react';
import { CaseInvestigation, GraphNode, TransferHop, LaunderingPattern, UserProfile } from '../types';
import { GlassBoxAttributionModal } from './GlassBoxAttributionModal';
import { RiskScorePanel } from './RiskScorePanel';
import { CrossChainPathView } from './CrossChainPathView';
import { WalletClusterExplorer } from './WalletClusterExplorer';
import { LaunderingPatternsWidget } from './LaunderingPatternsWidget';
import { SubpoenaGeneratorModal } from './SubpoenaGeneratorModal';

interface WalletTraceScreenProps {
  currentCase: CaseInvestigation;
  currentUser: UserProfile;
  onBackToCases: () => void;
  onOpenReport: () => void;
  onUpdateCase?: (updated: CaseInvestigation) => void;
}

export const WalletTraceScreen: React.FC<WalletTraceScreenProps> = ({
  currentCase,
  currentUser,
  onBackToCases,
  onOpenReport,
  onUpdateCase
}) => {
  const [activeTab, setActiveTab] = useState<'graph' | 'risk' | 'crosschain' | 'clusters'>('graph');
  const [graphMode, setGraphMode] = useState<'standard' | 'crosschain' | 'clusters'>('standard');
  const [zoomLevel, setZoomLevel] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [selectedHop, setSelectedHop] = useState<TransferHop | null>(null);
  const [showGlassBoxModal, setShowGlassBoxModal] = useState(false);
  const [showSubpoenaModal, setShowSubpoenaModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(currentCase.hops.length - 1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [activeHighlightedPatternId, setActiveHighlightedPatternId] = useState<string | null>(null);
  const [isWatched, setIsWatched] = useState(false);
  const [watchToast, setWatchToast] = useState<string | null>(null);

  const canvasRef = useRef<SVGSVGElement | null>(null);

  // Playback timer for transaction step playback
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setActiveStepIndex(prev => {
          if (prev >= currentCase.hops.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1400);
    }
    return () => clearInterval(timer);
  }, [isPlaying, currentCase.hops.length]);

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.2, 2.2));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.2, 0.5));
  const handleResetZoom = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).tagName === 'svg' || (e.target as HTMLElement).id === 'graph-canvas-bg') {
      setIsPanning(true);
      setPanStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPanOffset({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y
      });
    }
  };

  const handleMouseUp = () => setIsPanning(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleHopClick = (hop: TransferHop, index: number) => {
    setSelectedHop(hop);
    setActiveStepIndex(index);
    const matchedNode = currentCase.nodes.find(
      n => n.address.toLowerCase() === hop.toAddress.toLowerCase() || n.address.toLowerCase() === hop.fromAddress.toLowerCase()
    );
    if (matchedNode) {
      setSelectedNode(matchedNode);
    }
  };

  const handleHighlightPattern = (pattern: LaunderingPattern) => {
    if (activeHighlightedPatternId === pattern.id) {
      setActiveHighlightedPatternId(null);
    } else {
      setActiveHighlightedPatternId(pattern.id);
      // If node is in involved nodes, select the first node
      const firstInvolvedNode = currentCase.nodes.find(n => pattern.involvedNodeIds.includes(n.id));
      if (firstInvolvedNode) {
        setSelectedNode(firstInvolvedNode);
      }
    }
  };

  const handleToggleWatch = (address: string) => {
    setIsWatched(!isWatched);
    const msg = !isWatched
      ? `Wallet ${address.slice(0, 10)}... added to live alert watchlist`
      : `Wallet removed from watchlist`;
    setWatchToast(msg);
    setTimeout(() => setWatchToast(null), 3000);
  };

  const activePattern = (currentCase.launderingPatterns || []).find(p => p.id === activeHighlightedPatternId);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-6">
      {/* Toast Notification */}
      {watchToast && (
        <div className="fixed bottom-6 right-6 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3 z-50 text-[13px] border border-slate-800 animate-slideUp">
          <span className="material-symbols-outlined text-amber-400 text-[20px]">notifications_active</span>
          <span>{watchToast}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={onBackToCases}
              className="text-[12px] text-slate-500 hover:text-slate-900 transition-colors flex items-center gap-1 font-medium cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">arrow_back</span>
              Cases
            </button>
            <span className="text-slate-300">/</span>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-code">
              CASE ID: {currentCase.referenceId}
            </span>
            <span className="bg-slate-100 text-slate-900 px-2.5 py-0.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 ml-1">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500"></span>
              {currentCase.status}
            </span>
            <span className="bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-full text-[11px] font-bold">
              {currentCase.network}
            </span>
          </div>
          <h1 className="text-[28px] font-bold text-slate-900 tracking-tight leading-tight">
            {currentCase.caseName}
          </h1>
        </div>

        {/* Top Header Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => handleToggleWatch(currentCase.targetAddress)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12px] font-bold transition-all shadow-xs cursor-pointer border ${
              isWatched
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-[17px] text-amber-600">
              {isWatched ? 'notifications_active' : 'notification_add'}
            </span>
            <span>{isWatched ? 'Watching Alerts' : 'Watch Wallet'}</span>
          </button>

          <button
            onClick={() => setShowGlassBoxModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-[12px] font-bold hover:bg-slate-800 transition-all shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17px] text-emerald-400">visibility</span>
            <span>Why This VASP?</span>
          </button>

          <button
            onClick={() => setShowSubpoenaModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-900 text-[12px] font-bold hover:bg-slate-50 transition-colors shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17px] text-amber-600">gavel</span>
            <span>Draft Subpoena</span>
          </button>

          <button
            onClick={onOpenReport}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-[12px] font-bold hover:bg-emerald-500 active:scale-[0.98] transition-all shadow-xs cursor-pointer"
          >
            <span className="material-symbols-outlined text-[17px]">description</span>
            <span>Evidentiary Dossier</span>
          </button>
        </div>
      </div>

      {/* Laundering Pattern Detector Bar */}
      <LaunderingPatternsWidget
        patterns={currentCase.launderingPatterns}
        onHighlightPattern={handleHighlightPattern}
        activeHighlightedPatternId={activeHighlightedPatternId}
      />

      {/* Investigation Sub-Tabs */}
      <div className="flex items-center gap-6 border-b border-slate-200 text-[13px] font-semibold">
        <button
          onClick={() => setActiveTab('graph')}
          className={`py-3 flex items-center gap-2 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'graph'
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">account_tree</span>
          <span>Forensic Graph Canvas</span>
        </button>

        <button
          onClick={() => setActiveTab('risk')}
          className={`py-3 flex items-center gap-2 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'risk'
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">security</span>
          <span>Multi-Factor Risk Scoring</span>
          {currentCase.riskBreakdown && (
            <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
              {currentCase.riskBreakdown.overallScore}/100
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('crosschain')}
          className={`py-3 flex items-center gap-2 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'crosschain'
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">swap_horiz</span>
          <span>Cross-Chain Bridges &amp; Swaps</span>
          <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
            {(currentCase.crossChainHops || []).length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('clusters')}
          className={`py-3 flex items-center gap-2 border-b-2 cursor-pointer transition-colors ${
            activeTab === 'clusters'
              ? 'border-slate-900 text-slate-900'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">bubble_chart</span>
          <span>Wallet Clustering &amp; Co-Spend</span>
          <span className="bg-indigo-100 text-indigo-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
            {(currentCase.clusters || []).length}
          </span>
        </button>
      </div>

      {/* TAB 1: GRAPH CANVAS */}
      {activeTab === 'graph' && (
        <div className="grid grid-cols-12 gap-5">
          {/* Graph Column (8 cols) */}
          <div className="col-span-12 xl:col-span-8 bento-card flex flex-col min-h-[620px] overflow-hidden">
            {/* Graph Toolbar */}
            <div className="p-4 border-b border-slate-100 flex flex-wrap justify-between items-center bg-slate-50/60 rounded-t-2xl gap-2">
              <div className="flex items-center gap-3">
                <h2 className="text-[17px] font-bold text-slate-900">
                  Forensic Graph
                </h2>
                <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-xl p-0.5 text-[11px] font-bold">
                  <button
                    onClick={() => setGraphMode('standard')}
                    className={`px-2.5 py-1 rounded-lg transition-colors ${
                      graphMode === 'standard' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Standard Flow
                  </button>
                  <button
                    onClick={() => setGraphMode('crosschain')}
                    className={`px-2.5 py-1 rounded-lg transition-colors ${
                      graphMode === 'crosschain' ? 'bg-purple-600 text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Bridge View
                  </button>
                  <button
                    onClick={() => setGraphMode('clusters')}
                    className={`px-2.5 py-1 rounded-lg transition-colors ${
                      graphMode === 'clusters' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Cluster View
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Playback Controls */}
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  title={isPlaying ? 'Pause Playback' : 'Play Flow Chronology'}
                  className="p-1.5 px-2.5 text-slate-700 hover:text-slate-900 hover:bg-white rounded-xl transition-all flex items-center gap-1 text-[11px] font-semibold border border-slate-200 bg-white shadow-xs cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">
                    {isPlaying ? 'pause' : 'play_arrow'}
                  </span>
                  <span>{isPlaying ? 'Pause' : 'Trace Step'}</span>
                </button>

                <div className="h-4 w-px bg-slate-200 mx-1" />

                <button
                  onClick={handleZoomIn}
                  title="Zoom In"
                  className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">zoom_in</span>
                </button>
                <button
                  onClick={handleZoomOut}
                  title="Zoom Out"
                  className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">zoom_out</span>
                </button>
                <button
                  onClick={handleResetZoom}
                  title="Reset View"
                  className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">center_focus_strong</span>
                </button>
              </div>
            </div>

            {/* Interactive Graph Canvas Area */}
            <div
              className="flex-1 relative overflow-hidden bg-slate-50/40 flex items-center justify-center select-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            >
              {/* Background Grid Pattern */}
              <div
                id="graph-canvas-bg"
                className="absolute inset-0 bg-grid-light opacity-60 pointer-events-auto"
              />

              {/* Active Pattern Overlay Notification */}
              {activePattern && (
                <div className="absolute top-4 left-4 bg-slate-900/90 text-white px-3.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-2 z-20 backdrop-blur-xs border border-slate-700 shadow-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Highlighting: {activePattern.name} ({activePattern.confidence}% confidence)</span>
                  <button
                    onClick={() => setActiveHighlightedPatternId(null)}
                    className="ml-1 text-slate-400 hover:text-white"
                  >
                    ×
                  </button>
                </div>
              )}

              {/* SVG Visual Graph */}
              <svg
                ref={canvasRef}
                className="w-full h-full absolute inset-0 cursor-grab active:cursor-grabbing"
                viewBox="0 0 880 520"
              >
                <g
                  transform={`translate(${panOffset.x}, ${panOffset.y}) scale(${zoomLevel})`}
                  className="transition-transform duration-75"
                >
                  {/* Arrow markers */}
                  <defs>
                    <marker
                      id="arrow-active"
                      viewBox="0 0 10 10"
                      refX="22"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#0F172A" />
                    </marker>
                    <marker
                      id="arrow-bridge"
                      viewBox="0 0 10 10"
                      refX="22"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#9333ea" />
                    </marker>
                    <marker
                      id="arrow-risk"
                      viewBox="0 0 10 10"
                      refX="22"
                      refY="5"
                      markerWidth="6"
                      markerHeight="6"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 0 L 10 5 L 0 10 z" fill="#ba1a1a" />
                    </marker>
                  </defs>

                  {/* Graph Links */}
                  {currentCase.links.map((link, i) => {
                    const sourceNode = currentCase.nodes.find(n => n.id === link.source);
                    const targetNode = currentCase.nodes.find(n => n.id === link.target);
                    if (!sourceNode || !targetNode) return null;

                    const isLinkHighlighted =
                      activePattern?.involvedNodeIds.includes(sourceNode.id) &&
                      activePattern?.involvedNodeIds.includes(targetNode.id);

                    const isBridge = link.isBridge || sourceNode.type === 'bridge' || targetNode.type === 'bridge';

                    return (
                      <g key={`link-${i}`}>
                        <line
                          x1={sourceNode.x}
                          y1={sourceNode.y}
                          x2={targetNode.x}
                          y2={targetNode.y}
                          stroke={isLinkHighlighted ? '#10B981' : isBridge ? '#9333ea' : '#0F172A'}
                          strokeWidth={isLinkHighlighted ? 4 : isBridge ? 3 : 2}
                          strokeDasharray={isBridge ? '5,5' : 'none'}
                          strokeOpacity={isLinkHighlighted ? 1 : 0.8}
                          markerEnd={isBridge ? 'url(#arrow-bridge)' : 'url(#arrow-active)'}
                        />
                        {/* Mid-point transfer pill */}
                        <g transform={`translate(${(sourceNode.x + targetNode.x) / 2}, ${(sourceNode.y + targetNode.y) / 2})`}>
                          <rect
                            x="-45"
                            y="-12"
                            width="90"
                            height="24"
                            rx="12"
                            fill={isBridge ? '#f3e8ff' : '#ffffff'}
                            stroke={isBridge ? '#c084fc' : '#e2e8f0'}
                            strokeWidth="1"
                            className="shadow-sm"
                          />
                          <text
                            x="0"
                            y="4"
                            textAnchor="middle"
                            className={`font-mono text-[10px] font-bold ${isBridge ? 'fill-purple-900' : 'fill-slate-900'}`}
                          >
                            {link.amount} {link.currency}
                          </text>
                        </g>
                      </g>
                    );
                  })}

                  {/* Graph Nodes */}
                  {currentCase.nodes.map(node => {
                    const isSelected = selectedNode?.id === node.id;
                    const isNodeInPattern = activePattern?.involvedNodeIds.includes(node.id);

                    let nodeFill = '#ffffff';
                    let strokeColor = '#0F172A';
                    let iconName = 'account_balance_wallet';

                    if (node.type === 'root') {
                      nodeFill = '#fef2f2';
                      strokeColor = '#ba1a1a';
                      iconName = 'radio_button_checked';
                    } else if (node.type === 'mixer') {
                      nodeFill = '#fef2f2';
                      strokeColor = '#ba1a1a';
                      iconName = 'blur_on';
                    } else if (node.type === 'bridge') {
                      nodeFill = '#faf5ff';
                      strokeColor = '#9333ea';
                      iconName = 'swap_horiz';
                    } else if (node.type === 'vasp') {
                      nodeFill = '#f0fdf4';
                      strokeColor = '#15803d';
                      iconName = 'account_balance';
                    }

                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        onClick={e => {
                          e.stopPropagation();
                          setSelectedNode(node);
                        }}
                        className="cursor-pointer group"
                      >
                        {/* Glow effect if selected or part of active pattern */}
                        {(isSelected || isNodeInPattern) && (
                          <circle
                            r="34"
                            fill={isNodeInPattern ? '#10B981' : '#0F172A'}
                            fillOpacity="0.2"
                            className="animate-pulse"
                          />
                        )}

                        {/* Node Shape */}
                        <circle
                          r="24"
                          fill={nodeFill}
                          stroke={isNodeInPattern ? '#10B981' : strokeColor}
                          strokeWidth={isSelected || isNodeInPattern ? 3 : 2}
                          className="transition-all group-hover:scale-110"
                        />

                        {/* Node Icon */}
                        <text
                          x="0"
                          y="6"
                          textAnchor="middle"
                          className="material-symbols-outlined text-[16px] fill-slate-800 select-none pointer-events-none"
                        >
                          {iconName}
                        </text>

                        {/* Network Badge */}
                        {node.network && (
                          <g transform="translate(14, -14)">
                            <circle r="8" fill="#0F172A" />
                            <text
                              x="0"
                              y="3"
                              textAnchor="middle"
                              className="text-[7px] font-bold fill-white select-none"
                            >
                              {node.network}
                            </text>
                          </g>
                        )}

                        {/* Risk Score Pill */}
                        {node.riskScore !== undefined && (
                          <g transform="translate(-16, -14)">
                            <circle
                              r="8"
                              fill={node.riskScore >= 80 ? '#ef4444' : node.riskScore >= 50 ? '#f59e0b' : '#10b981'}
                            />
                            <text
                              x="0"
                              y="3"
                              textAnchor="middle"
                              className="text-[7px] font-bold fill-white select-none"
                            >
                              {node.riskScore}
                            </text>
                          </g>
                        )}

                        {/* Node Label Below */}
                        <text
                          x="0"
                          y="38"
                          textAnchor="middle"
                          className="font-bold text-[11px] fill-slate-900"
                        >
                          {node.label}
                        </text>

                        {/* Entity or Address Subtext */}
                        <text
                          x="0"
                          y="50"
                          textAnchor="middle"
                          className="font-code text-[9px] fill-slate-500"
                        >
                          {node.address.slice(0, 6)}...{node.address.slice(-4)}
                        </text>
                      </g>
                    );
                  })}
                </g>
              </svg>
            </div>

            {/* Bottom Timeline Step Scrubber */}
            <div className="p-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between text-[11px] gap-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-500 uppercase">Chronology:</span>
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {currentCase.hops.map((hop, idx) => (
                    <button
                      key={hop.id}
                      onClick={() => handleHopClick(hop, idx)}
                      className={`px-2.5 py-1 rounded-lg font-bold transition-all whitespace-nowrap cursor-pointer ${
                        activeStepIndex === idx
                          ? 'bg-slate-900 text-white shadow-xs'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      Hop {idx + 1} ({hop.amount} {hop.currency})
                    </button>
                  ))}
                </div>
              </div>
              <span className="text-slate-400 font-mono hidden sm:inline">
                {currentCase.hops.length} Sequential Hops Mapped
              </span>
            </div>
          </div>

          {/* Right Column (4 cols): Forensic Node Inspector & Glass-Box Explainability */}
          <div className="col-span-12 xl:col-span-4 space-y-4">
            {/* Selected Node Details Card */}
            <div className="bento-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-slate-700 text-[20px]">manage_search</span>
                  <h3 className="text-[16px] font-bold text-slate-900">
                    {selectedNode ? selectedNode.label : 'Target Entity Inspector'}
                  </h3>
                </div>
                {selectedNode && (
                  <span className="bg-slate-100 text-slate-800 text-[10px] font-bold uppercase px-2 py-0.5 rounded-md">
                    {selectedNode.type}
                  </span>
                )}
              </div>

              {selectedNode ? (
                <div className="space-y-4 text-[12px]">
                  {/* Address */}
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Wallet Address</div>
                    <div className="flex items-center justify-between bg-slate-50 border border-slate-200 p-2 rounded-xl mt-1">
                      <span className="font-code text-slate-800 truncate text-[11px]">
                        {selectedNode.address}
                      </span>
                      <button
                        onClick={() => handleCopy(selectedNode.address)}
                        className="text-slate-500 hover:text-slate-900 p-1"
                        title="Copy Address"
                      >
                        <span className="material-symbols-outlined text-[15px]">
                          {copiedText === selectedNode.address ? 'check' : 'content_copy'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Entity & Balance */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl">
                      <div className="text-[10px] font-bold text-slate-400 uppercase">Balance</div>
                      <div className="font-bold text-slate-900 text-[13px] mt-0.5">
                        {selectedNode.balance}
                      </div>
                    </div>
                    <div className="p-2.5 bg-slate-50 border border-slate-200/80 rounded-xl">
                      <div className="text-[10px] font-bold text-slate-400 uppercase">Risk Level</div>
                      <div className="font-bold text-slate-900 text-[13px] mt-0.5 uppercase flex items-center gap-1">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            selectedNode.riskLevel === 'critical'
                              ? 'bg-red-500'
                              : selectedNode.riskLevel === 'high'
                              ? 'bg-orange-500'
                              : selectedNode.riskLevel === 'medium'
                              ? 'bg-amber-500'
                              : 'bg-emerald-500'
                          }`}
                        />
                        <span>{selectedNode.riskLevel}</span>
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  {selectedNode.tags && (
                    <div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Forensic Tags</div>
                      <div className="flex flex-wrap gap-1">
                        {selectedNode.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="bg-slate-100 text-slate-700 text-[10px] font-medium px-2 py-0.5 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* VASP Glass Box Trigger */}
                  {selectedNode.type === 'vasp' && (
                    <button
                      onClick={() => setShowGlassBoxModal(true)}
                      className="w-full py-2.5 bg-slate-900 text-white rounded-xl text-[12px] font-bold flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors shadow-xs cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[16px] text-emerald-400">psychology</span>
                      <span>Inspect Attribution Heuristics</span>
                    </button>
                  )}

                  <button
                    onClick={() => handleToggleWatch(selectedNode.address)}
                    className="w-full py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-[12px] font-bold flex items-center justify-center gap-1.5 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px] text-amber-600">notification_add</span>
                    <span>Set Watchlist Alert on Node</span>
                  </button>
                </div>
              ) : (
                <div className="text-center py-8 text-slate-400 space-y-2">
                  <span className="material-symbols-outlined text-[32px] text-slate-300">touch_app</span>
                  <p className="text-[12px]">Click on any node in the graph above to inspect attributes, risk scores, and forensic proofs.</p>
                </div>
              )}
            </div>

            {/* Attribution Summary Mini Card */}
            <div className="bento-card p-5 space-y-3 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 text-white">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Attributed Liquidation VASP
                </span>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {currentCase.attribution.confidenceScore}% Confidence
                </span>
              </div>
              <div className="text-[18px] font-bold text-white">
                {currentCase.attribution.vaspName}
              </div>
              <p className="text-slate-300 text-[12px] leading-relaxed line-clamp-3">
                {currentCase.attribution.reasoning}
              </p>
              <div className="pt-2 flex items-center justify-between border-t border-slate-700/60">
                <span className="text-[11px] text-slate-400 font-mono">
                  Cluster: {currentCase.attribution.clusterSize} Wallets
                </span>
                <button
                  onClick={() => setShowGlassBoxModal(true)}
                  className="text-emerald-400 hover:text-emerald-300 font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                >
                  <span>Evidence Citations</span>
                  <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MULTI-FACTOR RISK SCORING */}
      {activeTab === 'risk' && (
        <RiskScorePanel
          riskBreakdown={currentCase.riskBreakdown}
          targetAddress={currentCase.targetAddress}
          network={currentCase.network}
        />
      )}

      {/* TAB 3: CROSS-CHAIN PATHS */}
      {activeTab === 'crosschain' && (
        <CrossChainPathView crossChainHops={currentCase.crossChainHops} />
      )}

      {/* TAB 4: WALLET CLUSTER EXPLORER */}
      {activeTab === 'clusters' && (
        <WalletClusterExplorer clusters={currentCase.clusters} />
      )}

      {/* Glass-Box Explanation Modal */}
      {showGlassBoxModal && (
        <GlassBoxAttributionModal
          caseData={currentCase}
          onClose={() => setShowGlassBoxModal(false)}
          onOpenSubpoena={() => setShowSubpoenaModal(true)}
        />
      )}

      {/* Subpoena Package Generator Modal */}
      {showSubpoenaModal && (
        <SubpoenaGeneratorModal
          caseData={currentCase}
          user={currentUser}
          onClose={() => setShowSubpoenaModal(false)}
        />
      )}
    </div>
  );
};
