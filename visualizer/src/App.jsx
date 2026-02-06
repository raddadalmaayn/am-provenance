import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

// DATA MODELS
const STAKEHOLDERS = {
  DESIGNER: { id: 'designer', name: 'Designer', color: '#3b82f6', icon: '🎨' },
  SUPPLIER: { id: 'supplier', name: 'Material Supplier', color: '#8b5cf6', icon: '📦' },
  MANUFACTURER: { id: 'manufacturer', name: 'Manufacturer', color: '#06b6d4', icon: '🖨️' },
  QA: { id: 'qa', name: 'Quality Control', color: '#f59e0b', icon: '🔍' },
  CUSTOMER: { id: 'customer', name: 'Customer', color: '#10b981', icon: '👤' }
};

const LIFECYCLE_EVENTS = [
  { id: 1, name: 'Material Certification', caller: 'supplier', function: 'CreateMaterialCertification', dataSize: '~270 Bytes', naiveSize: '50 KB', description: 'Supplier certifies raw material batch' },
  { id: 2, name: 'Design Finalization', caller: 'designer', function: 'UploadDesign', dataSize: '~320 Bytes', naiveSize: '2 MB', description: 'Designer uploads CAD file hash' },
  { id: 3, name: 'Print Job Start', caller: 'manufacturer', function: 'CreatePrintJobStart', dataSize: '~380 Bytes', naiveSize: '10 KB', description: 'Manufacturing begins with machine ID' },
  { id: 4, name: 'Print Job Completion', caller: 'manufacturer', function: 'CreatePrintJobCompletion', dataSize: '~290 Bytes', naiveSize: '5 MB', description: 'Print completes, IoT data recorded' },
  { id: 5, name: 'QA & Certification', caller: 'qa', function: 'CreateQACertify', dataSize: '~310 Bytes', naiveSize: '150 KB', description: 'Quality control certifies product' },
  { id: 6, name: 'Customer Receipt', caller: 'customer', function: 'ConfirmReceipt', dataSize: '~200 Bytes', naiveSize: '~200 Bytes', description: 'Customer receives product' }
];

const PERF_DATA = {
  latency: { light: 47, n10: 128, n20: 108, n50: 160, n150: 148, n2m: 531, n5m: 1012 },
  throughput: { light: 471, n10: 277, n50: 117, n150: 47, n1m: 9.73 }
};

function LifecycleFlowViz({ currentStep, onStepClick }) {
  const W = 1800, H = 500, stepWidth = (W - 200) / LIFECYCLE_EVENTS.length;
  
  return (
    <svg className="maasSvg" viewBox={`0 0 ${W} ${H}`} style={{ width: W, height: H }}>
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.3" />
        </linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="3" /><feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      
      <text x={W/2} y={40} fontSize="16" fontWeight="900" fill="rgba(255,255,255,0.8)" textAnchor="middle">
        Product Lifecycle: Material → Design → Production → QA → Delivery
      </text>
      
      {LIFECYCLE_EVENTS.slice(0, -1).map((_, i) => {
        const active = currentStep > i;
        return <motion.line key={i} x1={100 + i * stepWidth + 35} y1={250} x2={100 + (i + 1) * stepWidth - 35} y2={250} 
          stroke={active ? "url(#grad)" : "rgba(255,255,255,0.1)"} strokeWidth={active ? 3 : 2}
          initial={{ pathLength: 0 }} animate={{ pathLength: active ? 1 : 0 }} transition={{ duration: 0.5 }} />;
      })}
      
      {LIFECYCLE_EVENTS.map((ev, i) => {
        const x = 100 + i * stepWidth, active = currentStep === i, completed = currentStep > i;
        const sh = STAKEHOLDERS[ev.caller.toUpperCase()];
        return (
          <g key={ev.id} style={{ cursor: 'pointer' }} onClick={() => onStepClick(i)}>
            <motion.circle cx={x} cy={250} r={35} fill={completed ? sh.color : 'rgba(255,255,255,0.06)'} fillOpacity={completed ? 0.2 : 1}
              stroke={active ? sh.color : completed ? sh.color : 'rgba(255,255,255,0.2)'} strokeWidth={active ? 4 : 2}
              filter={active ? "url(#glow)" : ""} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: i * 0.05, type: "spring" }} whileHover={{ scale: 1.1 }} />
            <text x={x} y={258} fontSize="24" textAnchor="middle">{sh.icon}</text>
            <text x={x} y={310} fontSize="11" fontWeight="700" fill="rgba(255,255,255,0.8)" textAnchor="middle">{ev.name.split(' ')[0]}</text>
            <text x={x} y={325} fontSize="11" fontWeight="700" fill="rgba(255,255,255,0.8)" textAnchor="middle">{ev.name.split(' ').slice(1).join(' ')}</text>
            <text x={x} y={190} fontSize="10" fontWeight="900" fill={sh.color} textAnchor="middle">{sh.name.split(' ')[0]}</text>
            <text x={x} y={360} fontSize="9" fontWeight="800" fill="rgba(255,255,255,0.5)" textAnchor="middle">{ev.dataSize.split(' ')[0]}</text>
            {active && <motion.circle cx={x} cy={250} r={45} fill="none" stroke={sh.color} strokeWidth="2" opacity="0.6"
              initial={{ scale: 1, opacity: 0.6 }} animate={{ scale: 1.5, opacity: 0 }} transition={{ duration: 1.5, repeat: Infinity }} />}
          </g>
        );
      })}
      
      <motion.rect x={90} y={430} width={(currentStep / LIFECYCLE_EVENTS.length) * (W - 180)} height={6} fill="url(#grad)" rx="3"
        initial={{ width: 0 }} animate={{ width: (currentStep / LIFECYCLE_EVENTS.length) * (W - 180) }} transition={{ duration: 0.3 }} />
      <text x={W / 2} y={465} fontSize="13" fontWeight="900" fill="rgba(255,255,255,0.7)" textAnchor="middle">
        Progress: {currentStep}/{LIFECYCLE_EVENTS.length} Events • Lightweight Model (~270B per event)
      </text>
    </svg>
  );
}

function ArchitectureViz() {
  const W = 1800, H = 500, layers = [
    { name: 'Application Layer', color: '#3b82f6', comps: ['Web Dashboard', 'Hashing Service', 'API Gateway'] },
    { name: 'Blockchain Layer', color: '#fbbf24', comps: ['Smart Contract (Go)', 'Distributed Ledger', 'Consensus (Raft)'] },
    { name: 'Storage Layer', color: '#f97316', comps: ['IPFS Node', 'Database Cache'] }
  ];
  
  return (
    <svg className="maasSvg" viewBox={`0 0 ${W} ${H}`} style={{ width: W, height: H }}>
      <text x={W/2} y={35} fontSize="18" fontWeight="950" fill="rgba(255,255,255,0.9)" textAnchor="middle">System Architecture</text>
      {layers.map((layer, idx) => {
        const y = 70 + idx * 140;
        return (
          <g key={idx}>
            <motion.rect x={50} y={y} width={W - 100} height={120} fill="rgba(255,255,255,0.05)" stroke={layer.color} strokeWidth="2" rx="12"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: idx * 0.1 }} />
            <text x={70} y={y + 25} fontSize="14" fontWeight="950" fill={layer.color}>{layer.name}</text>
            {layer.comps.map((comp, i) => {
              const cx = 250 + i * 450;
              return (
                <g key={i}>
                  <rect x={cx} y={y + 15} width={200} height={70} fill="rgba(0,0,0,0.3)" stroke="rgba(255,255,255,0.2)" strokeWidth="1" rx="8" />
                  <text x={cx + 100} y={y + 55} fontSize="12" fontWeight="700" fill="rgba(255,255,255,0.9)" textAnchor="middle">{comp}</text>
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x={100} y={460} width={W - 200} height={30} fill="rgba(100,100,100,0.1)" stroke="rgba(255,255,255,0.15)" strokeWidth="1" rx="8" />
      <text x={W/2} y={480} fontSize="12" fontWeight="800" fill="rgba(255,255,255,0.6)" textAnchor="middle">
        🐳 Docker Infrastructure: Frontend ↔ Backend ↔ Hyperledger ↔ IPFS ↔ Database
      </text>
    </svg>
  );
}

function PerformanceViz({ metric }) {
  const W = 1800, H = 500;
  const data = metric === 'latency' 
    ? [{ l: 'Lightweight', v: 47, c: '#10b981' }, { l: '10KB', v: 128, c: '#f59e0b' }, { l: '50KB', v: 160, c: '#f97316' }, { l: '150KB', v: 148, c: '#ef4444' }, { l: '2MB', v: 531, c: '#dc2626' }, { l: '5MB', v: 1012, c: '#991b1b' }]
    : [{ l: 'Lightweight', v: 471, c: '#10b981' }, { l: '10KB', v: 277, c: '#f59e0b' }, { l: '50KB', v: 117, c: '#f97316' }, { l: '150KB', v: 47, c: '#ef4444' }, { l: '1MB', v: 9.73, c: '#dc2626' }];
  const maxValue = Math.max(...data.map(d => d.v));
  const barWidth = (W - 200) / data.length;
  
  return (
    <svg className="maasSvg" viewBox={`0 0 ${W} ${H}`} style={{ width: W, height: H }}>
      <text x={W/2} y={40} fontSize="18" fontWeight="950" fill="rgba(255,255,255,0.9)" textAnchor="middle">
        {metric === 'latency' ? 'Transaction Latency Comparison' : 'Throughput Comparison (TPS)'}
      </text>
      <line x1={100} y1={100} x2={100} y2={400} stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      <line x1={100} y1={400} x2={W - 50} y2={400} stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      {data.map((item, idx) => {
        const x = 150 + idx * barWidth, barHeight = (item.v / maxValue) * 260, y = 400 - barHeight;
        return (
          <g key={idx}>
            <motion.rect x={x} y={y} width={barWidth - 40} height={barHeight} fill={item.c} fillOpacity="0.8" rx="4"
              initial={{ height: 0, y: 400 }} animate={{ height: barHeight, y: y }} transition={{ delay: idx * 0.1, type: "spring" }} />
            <text x={x + (barWidth - 40) / 2} y={y - 10} fontSize="12" fontWeight="900" fill="rgba(255,255,255,0.9)" textAnchor="middle">{item.v.toFixed(metric === 'latency' ? 0 : 2)}</text>
            <text x={x + (barWidth - 40) / 2} y={425} fontSize="11" fontWeight="700" fill="rgba(255,255,255,0.7)" textAnchor="middle">{item.l}</text>
          </g>
        );
      })}
      <rect x={W - 380} y={100} width={330} height={100} fill="rgba(0,0,0,0.5)" stroke="rgba(255,255,255,0.2)" rx="8" />
      <text x={W - 360} y={130} fontSize="14" fontWeight="900" fill="#10b981">💡 Key Insights</text>
      {metric === 'latency' ? (
        <>
          <text x={W - 360} y={155} fontSize="11" fontWeight="700" fill="rgba(255,255,255,0.8)">• Lightweight: ~47ms average</text>
          <text x={W - 360} y={175} fontSize="11" fontWeight="700" fill="rgba(255,255,255,0.8)">• Naive 5MB: 21.5x slower</text>
        </>
      ) : (
        <>
          <text x={W - 360} y={155} fontSize="11" fontWeight="700" fill="rgba(255,255,255,0.8)">• Lightweight: 471 TPS</text>
          <text x={W - 360} y={175} fontSize="11" fontWeight="700" fill="rgba(255,255,255,0.8)">• Naive 1MB: 48x slower</text>
        </>
      )}
    </svg>
  );
}

export default function App() {
  const [mode, setMode] = useState('lifecycle');
  const [currentStep, setCurrentStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState('normal');
  const [metric, setMetric] = useState('latency');
  const speeds = { slow: 2000, normal: 1000, fast: 500 };
  
  useEffect(() => {
    if (!playing || mode !== 'lifecycle') return;
    const timer = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= LIFECYCLE_EVENTS.length - 1) { setPlaying(false); return prev; }
        return prev + 1;
      });
    }, speeds[speed]);
    return () => clearInterval(timer);
  }, [playing, speed, mode]);
  
  const handleReset = () => { setCurrentStep(0); setPlaying(false); };
  const handleStepClick = (step) => { setCurrentStep(step); setPlaying(false); };
  const currentEvent = LIFECYCLE_EVENTS[currentStep] || LIFECYCLE_EVENTS[0];
  
  return (
    <div className="page">
      <div className="topbar">
        <div>
          <h1 className="title">🔗 Hyperledger Fabric AM Provenance</h1>
          <p className="subtitle">Lightweight blockchain provenance for additive manufacturing. Hybrid on-chain/off-chain storage with IPFS.</p>
        </div>
        <div className="controls">
          <div className="ctrl">
            <div className="ctrlLabel">VISUALIZATION</div>
            <select value={mode} onChange={(e) => { setMode(e.target.value); handleReset(); }}>
              <option value="lifecycle">📊 Lifecycle (6 Events)</option>
              <option value="architecture">🏗️ Architecture</option>
              <option value="performance">⚡ Performance</option>
            </select>
          </div>
          {mode === 'lifecycle' && (
            <>
              <div className="ctrl">
                <div className="ctrlLabel">SPEED</div>
                <select value={speed} onChange={(e) => setSpeed(e.target.value)}>
                  <option value="slow">🐢 Slow</option>
                  <option value="normal">⚡ Normal</option>
                  <option value="fast">🚀 Fast</option>
                </select>
              </div>
              <button className="btn primary" onClick={() => setPlaying(!playing)} disabled={currentStep >= LIFECYCLE_EVENTS.length - 1}>
                {playing ? '⏸ Pause' : '▶ Play'}
              </button>
              <button className="btn" onClick={handleReset}>🔄 Reset</button>
            </>
          )}
          {mode === 'performance' && (
            <div className="ctrl">
              <div className="ctrlLabel">METRIC</div>
              <select value={metric} onChange={(e) => setMetric(e.target.value)}>
                <option value="latency">⏱️ Latency</option>
                <option value="throughput">🚀 TPS</option>
              </select>
            </div>
          )}
        </div>
      </div>
      
      {mode === 'lifecycle' && (
        <div className="status">Event {currentStep + 1}/6: {currentEvent.name}</div>
      )}
      {mode === 'architecture' && <div className="status">System Architecture: 3-Layer Design</div>}
      {mode === 'performance' && <div className="status">Performance: Lightweight vs Naive Model</div>}
      
      <div className="kpis">
        {mode === 'lifecycle' && (
          <>
            <div className="badge"><div className="badgeLabel">PROGRESS</div><div className="badgeValue">{((currentStep / LIFECYCLE_EVENTS.length) * 100).toFixed(0)}%</div></div>
            <div className="badge"><div className="badgeLabel">BLOCKCHAIN</div><div className="badgeValue" style={{ color: '#ef4444' }}>Hyperledger</div></div>
            <div className="badge"><div className="badgeLabel">ON-CHAIN</div><div className="badgeValue" style={{ color: '#10b981' }}>{currentEvent.dataSize}</div></div>
            <div className="badge"><div className="badgeLabel">OFF-CHAIN</div><div className="badgeValue" style={{ color: '#f97316' }}>IPFS</div></div>
            <div className="badge"><div className="badgeLabel">CALLER</div><div className="badgeValue" style={{ color: STAKEHOLDERS[currentEvent.caller.toUpperCase()].color }}>{STAKEHOLDERS[currentEvent.caller.toUpperCase()].name}</div></div>
            <div className="badge"><div className="badgeLabel">STATUS</div><div className="badgeValue" style={{ color: playing ? '#10b981' : '#ef4444' }}>{playing ? 'ACTIVE' : 'PAUSED'}</div></div>
          </>
        )}
        {mode === 'architecture' && (
          <>
            <div className="badge"><div className="badgeLabel">LAYERS</div><div className="badgeValue">3</div></div>
            <div className="badge"><div className="badgeLabel">CHAINCODE</div><div className="badgeValue" style={{ color: '#fbbf24' }}>Go</div></div>
            <div className="badge"><div className="badgeLabel">CONSENSUS</div><div className="badgeValue">Raft</div></div>
            <div className="badge"><div className="badgeLabel">STORAGE</div><div className="badgeValue" style={{ color: '#f97316' }}>Hybrid</div></div>
            <div className="badge"><div className="badgeLabel">CONTAINERS</div><div className="badgeValue" style={{ color: '#06b6d4' }}>Docker</div></div>
            <div className="badge"><div className="badgeLabel">NETWORK</div><div className="badgeValue">P2P</div></div>
          </>
        )}
        {mode === 'performance' && (
          <>
            <div className="badge"><div className="badgeLabel">LIGHTWEIGHT</div><div className="badgeValue" style={{ color: '#10b981' }}>{metric === 'latency' ? '47ms' : '471 TPS'}</div></div>
            <div className="badge"><div className="badgeLabel">NAIVE 10KB</div><div className="badgeValue" style={{ color: '#f59e0b' }}>{metric === 'latency' ? '128ms' : '277 TPS'}</div></div>
            <div className="badge"><div className="badgeLabel">NAIVE 1MB</div><div className="badgeValue" style={{ color: '#dc2626' }}>{metric === 'latency' ? 'N/A' : '9.73 TPS'}</div></div>
            <div className="badge"><div className="badgeLabel">NAIVE 5MB</div><div className="badgeValue" style={{ color: '#991b1b' }}>{metric === 'latency' ? '1012ms' : 'N/A'}</div></div>
            <div className="badge"><div className="badgeLabel">IMPROVEMENT</div><div className="badgeValue" style={{ color: '#10b981' }}>{metric === 'latency' ? '21.5x' : '48x'}</div></div>
            <div className="badge"><div className="badgeLabel">MODEL</div><div className="badgeValue">Hash-Based</div></div>
          </>
        )}
      </div>
      
      <div className="vizCard">
        <AnimatePresence mode="wait">
          {mode === 'lifecycle' && <motion.div key="lifecycle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><LifecycleFlowViz currentStep={currentStep} onStepClick={handleStepClick} /></motion.div>}
          {mode === 'architecture' && <motion.div key="architecture" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><ArchitectureViz /></motion.div>}
          {mode === 'performance' && <motion.div key="performance" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><PerformanceViz metric={metric} /></motion.div>}
        </AnimatePresence>
      </div>
      
      <div className="bottomPanel">
        <div className="panelTitle">📋 Inspector Panel</div>
        <div className="inspectorGrid">
          <div className="inspectorCard">
            <div className="inspectorHead">{mode === 'lifecycle' ? 'Event Details' : mode === 'architecture' ? 'Architecture' : 'Performance'}</div>
            {mode === 'lifecycle' && (
              <>
                <div className="row"><span>Event</span><span>{currentEvent.name}</span></div>
                <div className="row"><span>Function</span><span style={{ color: '#06b6d4' }}>{currentEvent.function}()</span></div>
                <div className="row"><span>Caller</span><span style={{ color: STAKEHOLDERS[currentEvent.caller.toUpperCase()].color }}>{STAKEHOLDERS[currentEvent.caller.toUpperCase()].name}</span></div>
                <div className="row"><span>On-Chain</span><span style={{ color: '#10b981' }}>{currentEvent.dataSize}</span></div>
                <div className="row"><span>Naive Size</span><span style={{ color: '#ef4444' }}>{currentEvent.naiveSize}</span></div>
                <div className="hint">{currentEvent.description}</div>
              </>
            )}
            {mode === 'architecture' && (
              <>
                <div className="row"><span>Model</span><span>Hybrid Storage</span></div>
                <div className="row"><span>On-Chain</span><span>Hashes & Metadata</span></div>
                <div className="row"><span>Off-Chain</span><span>Large Files (IPFS)</span></div>
                <div className="hint">Three-layer architecture: Application interfaces, Blockchain consensus, Storage management.</div>
              </>
            )}
            {mode === 'performance' && (
              <>
                <div className="row"><span>Test Network</span><span>Hyperledger Fabric</span></div>
                <div className="row"><span>Lightweight Adv</span><span style={{ color: '#10b981' }}>{metric === 'latency' ? '21.5x faster' : '48x higher TPS'}</span></div>
                <div className="row"><span>Method</span><span>Node.js SDK</span></div>
                <div className="hint">Performance benchmarks show massive advantage for hash-based approach.</div>
              </>
            )}
          </div>
          <div className="inspectorCard">
            <div className="inspectorHead">🔒 System Info</div>
            <div className="row"><span>Blockchain</span><span style={{ color: '#ef4444' }}>Hyperledger Fabric</span></div>
            <div className="row"><span>Smart Contract</span><span style={{ color: '#fbbf24' }}>Go Chaincode</span></div>
            <div className="row"><span>Storage</span><span style={{ color: '#f97316' }}>IPFS + On-Chain</span></div>
            <div className="row"><span>Consensus</span><span>Raft / PBFT</span></div>
            <div className="row"><span>Integrity</span><span style={{ color: '#10b981' }}>✓ SHA-256</span></div>
            <div className="hint">Cryptographic hashing links on-chain records to off-chain files. Every lifecycle event immutably recorded.</div>
          </div>
        </div>
      </div>
      
      <div className="footer">GitHub: raddadalmaayn/am-provenance • Hyperledger Fabric • IPFS</div>
    </div>
  );
}
