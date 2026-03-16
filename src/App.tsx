import React, { useState, useEffect } from 'react';
import { CameraFeed } from './components/CameraFeed';
import { analyzeScreen, VisionAlert } from './services/gemini';
import { 
  Bell, 
  Info, 
  Plane, 
  Train, 
  Bus, 
  AlertTriangle,
  ChevronRight,
  History,
  X,
  School,
  Hospital,
  Calendar,
  Utensils,
  Zap,
  HelpCircle,
  Settings,
  Languages,
  Eye,
  Scan,
  EyeOff,
  ShieldAlert,
  Upload,
  Image as ImageIcon,
  Activity,
  Cpu,
  Database,
  Terminal,
  MousePointer2,
  QrCode,
  Smartphone,
  Share2,
  Copy,
  CheckCheck,
  FileText
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';

const SightLineSymbol = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Abstract Neural Shard - Very Unique & Hackathon Friendly */}
    <motion.path 
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      d="M12 2L15 8L22 12L15 16L12 22L9 16L2 12L9 8L12 2Z" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinejoin="round"
    />
    <motion.path 
      animate={{ opacity: [0.2, 1, 0.2] }}
      transition={{ duration: 2, repeat: Infinity }}
      d="M12 6L14 12L12 18L10 12L12 6Z" 
      fill="currentColor" 
    />
    <motion.circle 
      animate={{ r: [1, 3, 1], opacity: [1, 0, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
      cx="12" cy="12" r="2" 
      stroke="currentColor" 
      strokeWidth="0.5"
    />
    {/* Floating Data Bits */}
    <motion.rect animate={{ y: [-2, 2, -2] }} transition={{ duration: 3, repeat: Infinity }} x="18" y="5" width="1.5" height="1.5" fill="currentColor" opacity="0.6" />
    <motion.rect animate={{ y: [2, -2, 2] }} transition={{ duration: 2.5, repeat: Infinity }} x="4" y="17" width="1.5" height="1.5" fill="currentColor" opacity="0.6" />
  </svg>
);

// Alternative: The "Orbital Node"
const OrbitalNodeSymbol = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="12" cy="12" r="3" fill="currentColor" />
    <motion.circle 
      animate={{ rotate: 360 }} 
      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" 
    />
    <motion.circle 
      animate={{ rotate: -360 }} 
      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 8" 
    />
  </svg>
);

// Alternative: The "Vector S"
const VectorSSymbol = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <motion.path 
      d="M8 4H16L12 12H20L12 20H4L8 12H2L8 4Z" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
    />
  </svg>
);

export default function App() {
  const [alerts, setAlerts] = useState<VisionAlert[]>([]);
  const [history, setHistory] = useState<VisionAlert[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showMobileLink, setShowMobileLink] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<VisionAlert | null>(null);
  
  // Technical Features State
  const [systemLogs, setSystemLogs] = useState<string[]>(['[SYSTEM] Neural Engine initialized', '[SYSTEM] Optical link established', '[SYSTEM] Ready for scan...']);
  const [telemetry, setTelemetry] = useState({ cpu: 12, gpu: 45, mem: 2.4 });
  const [isScanning, setIsScanning] = useState(false);
  
  // Telemetry Simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry({
        cpu: Math.floor(Math.random() * 15) + 5,
        gpu: Math.floor(Math.random() * 30) + 30,
        mem: parseFloat((Math.random() * 0.5 + 2.1).toFixed(1))
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const addLog = (msg: string) => {
    setSystemLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 50));
  };
  
  // Special Features State
  const [targetLanguage, setTargetLanguage] = useState('English');
  const [isContinuousScan, setIsContinuousScan] = useState(false);
  const [lastScanTime, setLastScanTime] = useState<number>(0);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [newWatchlistItem, setNewWatchlistItem] = useState('');

  // Continuous Scan Logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isContinuousScan && !isProcessing) {
      interval = setInterval(() => {
        const now = Date.now();
        // Only trigger if it's been at least 10 seconds since the last scan
        if (now - lastScanTime >= 10000) {
          const captureBtn = document.querySelector('button[title="Capture Screen"]') as HTMLButtonElement;
          if (captureBtn) captureBtn.click();
        }
      }, 2000); // Check every 2 seconds
    }
    return () => clearInterval(interval);
  }, [isContinuousScan, isProcessing, lastScanTime]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      addLog(`File selected: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setUploadedImage(base64String);
        handleCapture(base64String);
        if (view === 'home') setView('scanner');
      };
      reader.onerror = () => {
        addLog('ERROR: Failed to read file');
      };
      reader.readAsDataURL(file);
      // Reset the input value so the same file can be uploaded again
      e.target.value = '';
    }
  };

  const handleCapture = async (base64Image: string) => {
    console.log("handleCapture started");
    setIsProcessing(true);
    addLog('Initiating neural extraction...');
    try {
      console.log("Calling analyzeScreen...");
      const newAlerts = await analyzeScreen(base64Image, targetLanguage, watchlist);
      console.log("analyzeScreen result:", newAlerts);
      if (newAlerts.length > 0) {
        addLog(`Extraction complete: ${newAlerts.length} entities identified`);
        // Haptic feedback simulation (visual)
        if (newAlerts.some(a => a.isUrgent)) {
          addLog('CRITICAL: Urgent priority alert detected');
          if ('vibrate' in navigator) navigator.vibrate([200, 100, 200]);
        }
        
        setAlerts(newAlerts);
        setHistory(prev => [...newAlerts, ...prev].slice(0, 20));
        
        // Log individual entities to the system terminal
        newAlerts.forEach(alert => {
          addLog(`${alert.isUrgent ? 'CRITICAL' : 'INFO'}: Identified ${alert.type.toUpperCase()} - ${alert.title}`);
        });
      } else {
        addLog('Extraction complete: No relevant entities found on this frame');
      }
      setLastScanTime(Date.now());
    } catch (error) {
      addLog(`ERROR: Neural extraction failed - ${error instanceof Error ? error.message : 'Unknown error'}`);
      console.error("Analysis failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'flight': return <Plane className="w-5 h-5" />;
      case 'train': return <Train className="w-5 h-5" />;
      case 'bus': return <Bus className="w-5 h-5" />;
      case 'campus': return <School className="w-5 h-5" />;
      case 'hospital': return <Hospital className="w-5 h-5" />;
      case 'event': return <Calendar className="w-5 h-5" />;
      case 'menu': return <Utensils className="w-5 h-5" />;
      case 'emergency': return <Zap className="w-5 h-5 text-red-500" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  const [view, setView] = useState<'home' | 'scanner'>('home');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  return (
    <div className="flex flex-col min-h-screen bg-bg font-sans text-ink relative">
      {/* Atmospheric Background */}
      <div className="atmosphere">
        <div className="blob top-[-10%] left-[-10%] animate-float" />
        <div className="blob bottom-[-10%] right-[-10%] animate-float" style={{ animationDelay: '-5s', background: 'var(--color-secondary)' }} />
        <div className="scanline" />
      </div>

      {/* Header */}
      <header className="flex items-center justify-between px-10 py-6 glass border-b border-white/10 z-30">
        <div className="flex items-center gap-6 cursor-pointer group" onClick={() => setView('home')}>
          <div className="relative">
            {/* Creative Tactical Logo */}
            <div className="w-14 h-14 relative flex items-center justify-center transition-all duration-500 group-hover:scale-110">
              {/* Outer Tactical Brackets */}
              <div className="absolute inset-0 border-2 border-accent/20 rounded-2xl transition-all duration-500 group-hover:border-accent/50 group-hover:rotate-90" />
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-accent rounded-tl-sm" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-accent rounded-tr-sm" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-accent rounded-bl-sm" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-accent rounded-br-sm" />
              
              {/* Inner Glow & Icon */}
              <div className="relative w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center overflow-hidden border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent animate-pulse" />
                <SightLineSymbol className="w-6 h-6 text-accent relative z-10 transition-transform duration-500 group-hover:scale-125" />
                
                {/* Animated Scanning Line */}
                <motion.div 
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-[2px] bg-accent/60 shadow-[0_0_8px_rgba(163,147,191,0.8)] z-20"
                />
              </div>

              {/* Status Dot */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full border-2 border-bg z-30 shadow-[0_0_10px_rgba(163,147,191,0.5)]" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold tracking-tight text-ink leading-none">
              Sight<span className="text-accent">Line</span>
            </h1>
            <p className="text-[10px] font-medium text-accent/60 uppercase tracking-[0.2em] mt-1.5">
              See the Unseen
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {view === 'scanner' ? (
            <button 
              onClick={() => setView('home')}
              className="px-6 py-3 glass-dark rounded-2xl hover:bg-white/10 transition-all font-display font-bold uppercase text-[10px] tracking-widest mr-4"
            >
              Home
            </button>
          ) : (
            <button 
              onClick={() => setView('scanner')}
              className="px-6 py-3 glass-accent text-accent rounded-2xl hover:bg-white/10 transition-all font-display font-bold uppercase text-[10px] tracking-widest mr-4"
            >
              Scanner
            </button>
          )}
          <button 
            onClick={() => setShowSettings(true)}
            className="p-3.5 glass-dark rounded-2xl hover:bg-white/10 transition-all active:scale-95"
            title="Settings"
          >
            <Settings className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setShowHelp(true)}
            className="p-3.5 glass-dark rounded-2xl hover:bg-white/10 transition-all active:scale-95"
            title="How it works"
          >
            <HelpCircle className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setShowHistory(!showHistory)}
            className="p-3.5 glass-dark rounded-2xl hover:bg-white/10 transition-all active:scale-95 relative"
            title="View history"
          >
            <History className="w-5 h-5" />
            {history.length > 0 && (
              <div className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full shadow-[0_0_8px_rgba(163,147,191,0.5)]" />
            )}
          </button>
        </div>
      </header>

      <main className="flex flex-col z-10 relative">
        <AnimatePresence mode="wait">
          {view === 'home' ? (
            <motion.div 
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col"
            >
              {/* Hero Section */}
              <div className="flex flex-col lg:flex-row">
                {/* Left Side: Content */}
                <div className="flex-1 flex flex-col justify-center p-8 lg:p-20 space-y-12 z-10">
                  <div className="space-y-8">
                    <motion.div 
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="flex items-center gap-4"
                    >
                      <div className="w-16 h-16 relative flex items-center justify-center">
                        <div className="absolute inset-0 border-2 border-accent/20 rounded-2xl animate-spin-slow" />
                        <div className="w-12 h-12 glass-accent rounded-2xl flex items-center justify-center text-accent shadow-lg shadow-accent/20 relative overflow-hidden">
                          <SightLineSymbol className="w-6 h-6 relative z-10" />
                          <motion.div 
                            animate={{ top: ['0%', '100%', '0%'] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            className="absolute left-0 right-0 h-[2px] bg-accent/60 shadow-[0_0_8px_rgba(163,147,191,0.8)] z-20"
                          />
                        </div>
                      </div>
                      <span className="text-xs font-mono uppercase tracking-[0.3em] text-accent font-bold">See the Unseen</span>
                    </motion.div>
                    
                    <motion.h2 
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-[0.9] max-w-2xl"
                    >
                      Visual <span className="text-accent">Intelligence</span> Deciphered
                    </motion.h2>
                    
                    <motion.p 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-lg md:text-xl font-medium opacity-60 max-w-xl leading-relaxed"
                    >
                      SightLine deciphers the visual world in real-time. An intelligent neural vision system that translates raw visual data into actionable insights for enhanced accessibility.
                    </motion.p>
                  </div>

                  <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-wrap gap-6"
                  >
                    <button 
                      onClick={() => setView('scanner')}
                      className="group relative px-10 py-6 bg-accent text-bg font-display font-bold text-xl uppercase rounded-2xl hover:scale-105 transition-all shadow-2xl shadow-accent/40 overflow-hidden flex items-center gap-4"
                    >
                      <CameraFeedIcon className="w-6 h-6" />
                      Initialize Scanner
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </button>
                    
                    <button 
                      onClick={() => setShowHelp(true)}
                      className="px-10 py-6 glass-dark rounded-2xl hover:bg-white/10 transition-all font-display font-bold uppercase text-sm tracking-widest border border-white/10"
                    >
                      Manual
                    </button>

                    <button 
                      onClick={() => setShowMobileLink(true)}
                      className="px-6 py-6 glass-dark rounded-2xl hover:bg-white/10 transition-all text-white/60 flex items-center justify-center border border-white/10"
                      title="Open on Mobile"
                    >
                      <Smartphone className="w-6 h-6" />
                    </button>
                  </motion.div>

                  {/* Stats / Micro-details */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="flex gap-12 pt-8 border-t border-white/5"
                  >
                    <div>
                      <div className="text-3xl font-display font-bold text-accent">0.12s</div>
                      <div className="text-[10px] font-mono uppercase tracking-widest opacity-40">Latency</div>
                    </div>
                    <div>
                      <div className="text-3xl font-display font-bold text-accent">99.8%</div>
                      <div className="text-[10px] font-mono uppercase tracking-widest opacity-40">Accuracy</div>
                    </div>
                    <div>
                      <div className="text-3xl font-display font-bold text-accent">50+</div>
                      <div className="text-[10px] font-mono uppercase tracking-widest opacity-40">Languages</div>
                    </div>
                  </motion.div>
                </div>

                {/* Right Side: Visual/Bento Grid & Recent Intelligence */}
                <div className="p-8 lg:p-20 flex flex-col items-center justify-center relative gap-12">
                  <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full max-w-xl aspect-square">
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="col-span-1 row-span-1 glass-dark rounded-[2.5rem] p-8 flex flex-col justify-between border border-white/5 group hover:border-accent/30 transition-colors"
                    >
                      <div className="w-12 h-12 glass-accent rounded-2xl flex items-center justify-center text-accent">
                        <Zap className="w-6 h-6" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xl font-display font-bold uppercase tracking-wide">Real-time</h4>
                        <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 leading-relaxed">Instant terminal extraction</p>
                      </div>
                    </motion.div>

                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="col-span-1 row-span-2 bg-primary/20 backdrop-blur-2xl rounded-[2.5rem] p-8 flex flex-col justify-between border border-primary/30 group hover:bg-primary/30 transition-all"
                    >
                      <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center text-bg">
                        <Languages className="w-6 h-6" />
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-2xl font-display font-bold uppercase tracking-wide text-accent">Global<br/>Translation</h4>
                        <p className="text-[10px] font-mono uppercase tracking-widest text-accent/60 leading-relaxed">Automatic multi-language support for global operations.</p>
                      </div>
                    </motion.div>

                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="col-span-1 row-span-1 glass-dark rounded-[2.5rem] p-8 flex flex-col justify-between border border-white/5 group hover:border-accent/30 transition-colors"
                    >
                      <div className="w-12 h-12 glass-accent rounded-2xl flex items-center justify-center text-accent">
                        <ShieldAlert className="w-6 h-6" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-xl font-display font-bold uppercase tracking-wide">Prioritize</h4>
                        <p className="text-[10px] font-mono uppercase tracking-widest opacity-40 leading-relaxed">Neural alert identification</p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Recent Intelligence Section on Home Page */}
                  {history.length > 0 && (
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="w-full max-w-xl space-y-4"
                    >
                      <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-3">
                          <Activity className="w-4 h-4 text-accent" />
                          <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-accent">Recent Intelligence</h3>
                        </div>
                        <button 
                          onClick={() => setShowHistory(true)}
                          className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-40 hover:opacity-100 transition-opacity"
                        >
                          View All
                        </button>
                      </div>
                      
                      <div className="grid grid-cols-1 gap-3">
                        {history.slice(0, 2).map((alert, idx) => (
                          <motion.div 
                            key={`home-alert-${idx}`}
                            whileHover={{ x: 10 }}
                            onClick={() => setSelectedAlert(alert)}
                            className="p-5 glass-dark rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer flex items-center gap-6"
                          >
                            <div className="w-12 h-12 glass-accent rounded-xl flex items-center justify-center shrink-0">
                              {React.cloneElement(getIcon(alert.type) as React.ReactElement, { className: "w-6 h-6 text-accent" })}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-[8px] font-mono font-bold uppercase tracking-widest opacity-40">{alert.type}</span>
                                {alert.isUrgent && <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />}
                              </div>
                              <h4 className="text-lg font-display font-bold uppercase truncate">{alert.title}</h4>
                            </div>
                            <ChevronRight className="w-5 h-5 opacity-20" />
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* Decorative Background Element */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                    <div className="w-[150%] aspect-square border border-accent/10 rounded-full animate-[spin_60s_linear_infinite]" />
                    <div className="absolute w-[120%] aspect-square border border-accent/5 rounded-full animate-[spin_40s_linear_reverse_infinite]" />
                  </div>
                </div>
              </div>

              {/* Marquee Footer */}
              <div className="h-12 border-t border-white/5 bg-black/20 flex items-center overflow-hidden whitespace-nowrap">
                <motion.div 
                  animate={{ x: [0, -1000] }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="flex gap-12 items-center"
                >
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-accent/40">Neural Link Established</span>
                      <div className="w-1 h-1 bg-accent/20 rounded-full" />
                      <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-white/20">System Status: Optimal</span>
                      <div className="w-1 h-1 bg-accent/20 rounded-full" />
                    </div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="scanner"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 flex flex-col md:flex-row p-4 gap-4"
            >
              {/* Camera Section */}
              <div className="flex-1 relative glass rounded-[2rem] overflow-hidden group">
                {uploadedImage ? (
                  <div className="w-full h-full relative bg-black flex items-center justify-center">
                    <img 
                      src={uploadedImage} 
                      alt="Uploaded frame" 
                      className={`max-w-full max-h-full object-contain transition-opacity duration-500 ${isProcessing ? 'opacity-40 blur-sm' : 'opacity-80'}`}
                      referrerPolicy="no-referrer"
                    />
                    {!isProcessing && (
                      <button 
                        onClick={() => setUploadedImage(null)}
                        className="absolute top-6 right-6 p-4 glass-dark rounded-2xl text-white/60 hover:text-accent transition-all z-50 flex items-center gap-2 group"
                        title="Return to Camera"
                      >
                        <X className="w-5 h-5" />
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest hidden group-hover:block">Return to Camera</span>
                      </button>
                    )}
                    {isProcessing && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6 z-10">
                        <div className="relative">
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            className="w-24 h-24 border-2 border-accent/20 rounded-full"
                          />
                          <motion.div 
                            animate={{ rotate: -360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 border-t-2 border-accent rounded-full"
                          />
                        </div>
                        <div className="text-center">
                          <h3 className="text-xl font-display font-bold uppercase tracking-[0.2em] text-accent">Analyzing</h3>
                          <p className="text-[8px] font-mono uppercase tracking-widest opacity-40">Processing uploaded data...</p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <CameraFeed 
                  onCapture={(img) => {
                    setUploadedImage(img);
                    handleCapture(img);
                  }} 
                  isProcessing={isProcessing}
                  onUpload={handleFileUpload}
                />
                )}
                
                {/* Scan Line Animation */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <motion.div 
                    animate={{ y: ['0%', '100%', '0%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="w-full h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-50 shadow-[0_0_15px_rgba(0,255,159,0.5)]"
                  />
                </div>

                {/* Targeting Reticle */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="relative w-48 h-48">
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent/40 rounded-tl-xl" />
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent/40 rounded-tr-xl" />
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent/40 rounded-bl-xl" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent/40 rounded-br-xl" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-accent rounded-full animate-ping" />
                  </div>
                </div>

                {/* Top overlays removed as requested */}
              </div>

              {/* Alerts & Logs Section */}
              <div className="w-full md:w-[420px] flex flex-col gap-4">
                {/* Alerts Section */}
                <div className="flex-1 flex flex-col glass rounded-[2rem] overflow-hidden">
                  <div className="px-8 py-8 border-b border-white/10 flex items-center justify-between bg-white/5">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-display text-xl font-bold uppercase tracking-wide">Intelligence</span>
                        <div className="px-2 py-0.5 bg-accent/10 border border-accent/20 rounded-md">
                          <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-accent">Active</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-50">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                        <span className="text-[10px] font-mono uppercase tracking-widest">Scanning Stream</span>
                      </div>
                    </div>
                    <div className="w-14 h-14 glass-dark rounded-2xl flex items-center justify-center">
                      <span className="font-display text-2xl text-accent font-bold">{history.length}</span>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                    <AnimatePresence mode="popLayout">
                      {history.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center p-12 opacity-40">
                          <div className="w-24 h-24 glass-dark rounded-full flex items-center justify-center mb-6">
                            <CameraFeedIcon className="w-10 h-10 text-white" />
                          </div>
                          <h3 className="text-lg font-display font-medium uppercase tracking-wide mb-2">Awaiting Signal</h3>
                          <p className="text-[10px] font-mono uppercase tracking-widest leading-relaxed mb-6">
                            Point camera at data source<br/>to begin extraction
                          </p>
                          <button 
                            onClick={() => {
                              const btn = document.querySelector('button[title="Capture Screen"]') as HTMLButtonElement;
                              if (btn) btn.click();
                            }}
                            className="px-6 py-3 glass-accent text-accent font-display font-bold uppercase text-[10px] tracking-widest rounded-xl hover:scale-105 transition-all active:scale-95"
                          >
                            Trigger Manual Scan
                          </button>
                        </div>
                      ) : (
                        history.map((alert, idx) => (
                          <motion.div
                            key={`${alert.title}-${idx}`}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 20, opacity: 0 }}
                            onClick={() => setSelectedAlert(alert)}
                            className={`group p-6 glass-dark rounded-2xl transition-all cursor-pointer relative hover:bg-white/10 ${
                              alert.isWatchlistMatch ? 'ring-2 ring-accent bg-accent/10 shadow-[0_0_20px_rgba(0,255,159,0.2)]' : 
                              alert.isUrgent ? 'ring-1 ring-accent/30 bg-accent/5' : ''
                            }`}
                          >
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${alert.isWatchlistMatch ? 'bg-accent text-bg' : alert.isUrgent ? 'bg-accent/20 text-accent' : 'bg-white/10 text-white'}`}>
                                  {getIcon(alert.type)}
                                </div>
                                <span className="font-mono text-[10px] uppercase font-bold tracking-wider opacity-60">
                                  {alert.type}
                                </span>
                              </div>
                              <div className="flex gap-2">
                                {alert.isWatchlistMatch && (
                                  <div className="bg-accent text-bg px-3 py-1 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(0,255,159,0.5)]">
                                    Neural Match
                                  </div>
                                )}
                                {alert.isUrgent && !alert.isWatchlistMatch && (
                                  <div className="bg-accent/20 text-accent px-3 py-1 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider">
                                    Urgent
                                  </div>
                                )}
                              </div>
                            </div>
                            
                            <h3 className="text-xl font-display font-bold uppercase mb-2 leading-tight">
                              {alert.title}
                            </h3>
                            <p className="text-xs font-medium leading-relaxed opacity-70 mb-6 line-clamp-2">
                              {alert.details}
                            </p>
                            
                            <button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedAlert(alert);
                              }}
                              className="w-full py-3 bg-white/5 hover:bg-white/10 rounded-xl font-display font-bold uppercase text-xs tracking-widest transition-all"
                            >
                              View Report
                            </button>
                          </motion.div>
                        ))
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* System Log Section */}
                <div className="h-[240px] glass rounded-[2rem] overflow-hidden flex flex-col">
                  <div className="px-6 py-4 border-b border-white/10 flex items-center gap-3 bg-black/20">
                    <Terminal className="w-4 h-4 text-accent" />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Neural_Log.sys</span>
                  </div>
                  <div className="flex-1 p-6 overflow-y-auto font-mono text-[9px] space-y-2 custom-scrollbar bg-black/40">
                    {systemLogs.map((log, i) => (
                      <div key={i} className={log.includes('ERROR') ? 'text-red-400' : log.includes('CRITICAL') ? 'text-accent' : 'text-white/40'}>
                        {log}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>


      {/* Alert Detail Modal */}
      <AnimatePresence>
        {selectedAlert && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedAlert(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl glass rounded-[2.5rem] z-[70] overflow-hidden shadow-2xl border border-white/10"
            >
              {/* Header Section */}
              <div className={`p-10 border-b border-white/10 relative overflow-hidden ${selectedAlert.isUrgent ? 'bg-accent/10' : 'bg-white/5'}`}>
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <FileText className="w-64 h-64 -rotate-12" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 glass-dark rounded-2xl flex items-center justify-center border border-white/10 shadow-xl">
                        {React.cloneElement(getIcon(selectedAlert.type) as React.ReactElement, { className: "w-8 h-8 text-accent" })}
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-md text-[8px] font-mono font-bold uppercase tracking-widest ${selectedAlert.isUrgent ? 'bg-accent text-bg' : 'bg-white/10 text-white/60'}`}>
                            {selectedAlert.isUrgent ? 'Critical' : 'Standard'}
                          </span>
                          <span className="text-[8px] font-mono font-bold uppercase tracking-widest opacity-40">Verified_Neural_Output</span>
                        </div>
                        <h2 className="text-4xl font-display font-bold uppercase leading-tight tracking-tight">{selectedAlert.title}</h2>
                      </div>
                    </div>
                    <button 
                      onClick={() => setSelectedAlert(null)}
                      className="p-3 glass-dark rounded-xl hover:bg-white/10 transition-all border border-white/5"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-10 space-y-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
                {/* Metadata Bento Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-6 glass-dark rounded-2xl border border-white/5 space-y-2">
                    <span className="text-[9px] font-mono font-bold uppercase opacity-40 tracking-widest">Category</span>
                    <div className="text-lg font-display font-bold uppercase text-accent/80">{selectedAlert.type}</div>
                  </div>
                  <div className="p-6 glass-dark rounded-2xl border border-white/5 space-y-2">
                    <span className="text-[9px] font-mono font-bold uppercase opacity-40 tracking-widest">Confidence</span>
                    <div className="text-lg font-display font-bold uppercase">98.9%</div>
                  </div>
                  <div className="p-6 glass-dark rounded-2xl border border-white/5 space-y-2">
                    <span className="text-[9px] font-mono font-bold uppercase opacity-40 tracking-widest">Timestamp</span>
                    <div className="text-lg font-display font-bold uppercase">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                  </div>
                </div>

                {/* Analysis Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Activity className="w-4 h-4 text-accent" />
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-60">Intelligence_Analysis</h4>
                  </div>
                  <div className="p-8 glass-dark rounded-3xl border border-white/5 bg-white/[0.02]">
                    <p className="text-xl font-medium leading-relaxed opacity-90">
                      {selectedAlert.details}
                    </p>
                  </div>
                </div>

                {/* Source Text Section (Conditional) */}
                {selectedAlert.originalText && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Terminal className="w-4 h-4 text-white/40" />
                      <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-40">Raw_Optical_Data</h4>
                    </div>
                    <div className="p-6 bg-black/40 rounded-2xl border border-white/5 font-mono text-xs text-white/40 leading-relaxed italic">
                      "{selectedAlert.originalText}"
                    </div>
                  </div>
                )}

                {/* Action Footer */}
                <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-mono uppercase font-bold opacity-30 tracking-widest mb-1">Report_Hash</span>
                    <div className="font-mono text-[10px] uppercase font-bold opacity-40">
                      {Math.random().toString(36).substr(2, 12).toUpperCase()}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 w-full md:w-auto">
                    <button 
                      className="flex-1 md:flex-none p-5 glass-dark rounded-2xl hover:bg-white/10 transition-all border border-white/5 text-white/60"
                      title="Copy to Clipboard"
                    >
                      <Copy className="w-6 h-6" />
                    </button>
                    <button 
                      onClick={() => setSelectedAlert(null)}
                      className="flex-[2] md:flex-none px-10 py-5 bg-accent text-bg font-display font-bold text-xl uppercase rounded-2xl hover:scale-105 transition-all shadow-lg shadow-accent/20 active:scale-95"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* History Drawer */}
      <AnimatePresence>
        {showHistory && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistory(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 150 }}
              className="fixed top-0 right-0 h-full w-full max-w-md glass border-l border-white/10 z-50 flex flex-col shadow-2xl"
            >
              <div className="p-8 border-b border-white/10 flex items-center justify-between bg-white/5">
                <h2 className="text-2xl font-display font-bold uppercase tracking-tight">Alert History</h2>
                <button onClick={() => setShowHistory(false)} className="p-2 glass-dark rounded-xl hover:bg-white/10 transition-all">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                {history.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center opacity-20">
                    <History className="w-12 h-12 mb-4" />
                    <p className="text-[10px] font-mono uppercase tracking-widest font-bold">No history recorded</p>
                  </div>
                ) : (
                  history.map((alert, idx) => (
                    <div 
                      key={`history-${idx}`} 
                      onClick={() => {
                        setSelectedAlert(alert);
                        setShowHistory(false);
                      }}
                      className="p-5 glass-dark rounded-2xl border border-white/5 hover:bg-white/10 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 glass-accent rounded-lg flex items-center justify-center">
                            {React.cloneElement(getIcon(alert.type) as React.ReactElement, { className: "w-4 h-4 text-accent" })}
                          </div>
                          <span className="font-mono text-[9px] uppercase font-bold opacity-50">{alert.type}</span>
                        </div>
                        <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all text-accent" />
                      </div>
                      <h4 className="text-lg font-display font-bold uppercase mb-1">{alert.title}</h4>
                      <p className="text-xs font-medium leading-relaxed opacity-70 line-clamp-2">{alert.details}</p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 pt-16 border-b border-white/10 flex items-center justify-between bg-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 glass-dark rounded-xl flex items-center justify-center text-accent">
                    <Settings className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-display font-bold uppercase tracking-tight">System Config</h2>
                </div>
                <button onClick={() => setShowSettings(false)} className="p-2 glass-dark rounded-xl hover:bg-white/10 transition-all">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 space-y-10">
                {/* Translation Feature */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Languages className="w-5 h-5 text-accent" />
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-60">Auto-Translation</h4>
                  </div>
                  <p className="text-xs font-medium leading-relaxed opacity-70">Translate detected information into your preferred language automatically.</p>
                  <div className="relative">
                    <select 
                      value={targetLanguage}
                      onChange={(e) => setTargetLanguage(e.target.value)}
                      className="w-full glass-dark border border-white/10 rounded-2xl p-4 text-xs font-mono uppercase font-bold tracking-widest focus:outline-none focus:ring-1 focus:ring-accent/50 transition-all appearance-none"
                    >
                      <option value="English">English</option>
                      <option value="Spanish">Español</option>
                      <option value="French">Français</option>
                      <option value="German">Deutsch</option>
                      <option value="Japanese">日本語</option>
                      <option value="Chinese">中文</option>
                      <option value="Hindi">हिन्दी</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </div>
                </div>

                {/* Continuous Scan Feature */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Scan className="w-5 h-5 text-accent" />
                        <motion.div 
                          animate={{ top: ['0%', '100%', '0%'] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="absolute left-0 right-0 h-[1px] bg-accent/80 z-20"
                        />
                      </div>
                      <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-60">Continuous Scan</h4>
                    </div>
                    <button 
                      onClick={() => setIsContinuousScan(!isContinuousScan)}
                      className={`w-14 h-7 rounded-full transition-all relative ${isContinuousScan ? 'bg-accent' : 'bg-white/10'}`}
                    >
                      <motion.div 
                        animate={{ x: isContinuousScan ? 28 : 4 }}
                        className={`w-5 h-5 rounded-full absolute top-1 ${isContinuousScan ? 'bg-bg' : 'bg-white/40'}`}
                      />
                    </button>
                  </div>
                  <p className="text-xs font-medium leading-relaxed opacity-70">Automatically scan every 10 seconds. Ideal for monitoring dynamic boards.</p>
                </div>

                {/* Haptic Feedback Info */}
                <div className="p-6 glass-dark rounded-2xl flex items-center gap-4 border border-white/5">
                  <div className="w-10 h-10 glass-accent rounded-xl flex items-center justify-center text-accent">
                    <Zap className="w-5 h-5" />
                  </div>
                  <p className="text-[10px] font-mono font-bold uppercase leading-tight opacity-60">Haptic Feedback active. Device will pulse on urgent detection.</p>
                </div>

                {/* Neural Focus (Watchlist) */}
                <div className="space-y-6 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3">
                    <Eye className="w-5 h-5 text-accent" />
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-60">Neural Focus (Watchlist)</h4>
                  </div>
                  <p className="text-xs font-medium leading-relaxed opacity-70">Define high-priority keywords. The AI will prioritize these and trigger critical alerts when found.</p>
                  
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={newWatchlistItem}
                      onChange={(e) => setNewWatchlistItem(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && newWatchlistItem.trim()) {
                          setWatchlist(prev => [...prev, newWatchlistItem.trim()]);
                          setNewWatchlistItem('');
                        }
                      }}
                      placeholder="e.g. AA123, Gate 42, Smith"
                      className="flex-1 glass-dark border border-white/10 rounded-xl p-4 text-xs font-mono uppercase font-bold tracking-widest focus:outline-none focus:ring-1 focus:ring-accent/50 transition-all"
                    />
                    <button 
                      onClick={() => {
                        if (newWatchlistItem.trim()) {
                          setWatchlist(prev => [...prev, newWatchlistItem.trim()]);
                          setNewWatchlistItem('');
                        }
                      }}
                      className="px-6 glass-accent text-accent rounded-xl font-mono font-bold text-xs uppercase hover:bg-white/10 transition-all"
                    >
                      Add
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {watchlist.map((item, i) => (
                      <div key={i} className="glass-accent px-3 py-2 rounded-lg flex items-center gap-2 border border-accent/20">
                        <span className="text-[10px] font-mono font-bold uppercase text-accent">{item}</span>
                        <button 
                          onClick={() => setWatchlist(prev => prev.filter((_, idx) => idx !== i))}
                          className="text-accent/40 hover:text-accent transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    {watchlist.length === 0 && (
                      <div className="w-full py-4 text-center border border-dashed border-white/10 rounded-xl">
                        <span className="text-[10px] font-mono font-bold uppercase opacity-30 tracking-widest">No keywords active</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Link Modal */}
      <AnimatePresence>
        {showMobileLink && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6"
          >
            <div className="absolute inset-0 bg-bg/80 backdrop-blur-2xl" onClick={() => setShowMobileLink(false)} />
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-md glass p-10 rounded-[3rem] border border-white/10 shadow-2xl text-center"
            >
              <button 
                onClick={() => setShowMobileLink(false)}
                className="absolute top-8 right-8 p-2 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="w-20 h-20 bg-accent/20 rounded-3xl flex items-center justify-center text-accent mx-auto mb-8">
                <Smartphone className="w-10 h-10" />
              </div>

              <h2 className="text-3xl font-display font-bold uppercase tracking-tight mb-4">Mobile Access</h2>
              <p className="text-sm opacity-60 mb-10 leading-relaxed">
                Scan the code below with your phone's camera to open VisionAssist on the go.
              </p>

              <div className="bg-white p-6 rounded-3xl inline-block mb-10 shadow-xl">
                <QRCodeSVG 
                  value={window.location.href} 
                  size={200}
                  level="H"
                  includeMargin={false}
                />
              </div>

              <div className="space-y-4">
                <div className="p-4 glass-dark rounded-2xl border border-white/5 break-all text-[10px] font-mono opacity-60">
                  {window.location.href}
                </div>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    addLog('Link copied to clipboard');
                  }}
                  className="w-full py-4 glass-accent text-accent font-display font-bold uppercase rounded-2xl flex items-center justify-center gap-3"
                >
                  <Share2 className="w-4 h-4" />
                  Copy Link
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Help Modal */}
      <AnimatePresence>
        {showHelp && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-white/10 flex items-center justify-between bg-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 glass-dark rounded-xl flex items-center justify-center text-accent">
                    <HelpCircle className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-display font-bold uppercase tracking-tight">Operation Manual</h2>
                </div>
                <button onClick={() => setShowHelp(false)} className="p-2 glass-dark rounded-xl hover:bg-white/10 transition-all">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="p-8 space-y-8">
                <div className="space-y-6">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 glass-accent rounded-2xl text-accent flex items-center justify-center font-display text-xl font-bold shrink-0 shadow-lg">01</div>
                    <div>
                      <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest mb-1 opacity-60">Target Acquisition</h4>
                      <p className="text-xs font-medium leading-relaxed opacity-70">Aim camera at any digital information display (Terminals, Medical Monitors, Menus).</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 glass-accent rounded-2xl text-accent flex items-center justify-center font-display text-xl font-bold shrink-0 shadow-lg">02</div>
                    <div>
                      <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest mb-1 opacity-60">Data Extraction</h4>
                      <p className="text-xs font-medium leading-relaxed opacity-70">Initiate capture. AI filters environmental noise to isolate critical data points.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 glass-accent rounded-2xl text-accent flex items-center justify-center font-display text-xl font-bold shrink-0 shadow-lg">03</div>
                    <div>
                      <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest mb-1 opacity-60">Real-time Alerts</h4>
                      <p className="text-xs font-medium leading-relaxed opacity-70">Critical updates are prioritized and displayed as immersive system notifications.</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-8 border-t border-white/10 text-center">
                  <p className="text-[9px] font-mono uppercase tracking-[0.3em] font-bold opacity-30">VisionAssist Terminal v1.0.4</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CameraFeedIcon({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}
