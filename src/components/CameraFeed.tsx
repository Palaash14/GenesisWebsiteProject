import React, { useRef, useEffect, useState } from 'react';
import { CameraOff, RefreshCw, Zap, Maximize2, ShieldAlert, Plus, Minus, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CameraFeedProps {
  onCapture: (image: string) => void;
  isProcessing: boolean;
  onUpload?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const CameraFeed: React.FC<CameraFeedProps> = ({ onCapture, isProcessing, onUpload }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isFlashActive, setIsFlashActive] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    startCamera();
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [facingMode]);

  const startCamera = async () => {
    try {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facingMode, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false
      });
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
      setError(null);
    } catch (err) {
      setError("Camera access denied. Please check permissions.");
      console.error("Error accessing camera:", err);
    }
  };

  const toggleFacingMode = () => {
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  const captureImage = () => {
    console.log("Capture triggered");
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      if (video.videoWidth === 0 || video.videoHeight === 0) {
        console.warn("Video not ready for capture");
        return;
      }

      // We want the output to be a standard size, but cropped based on zoom
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // Calculate the source rectangle for digital zoom
        const sw = video.videoWidth / zoom;
        const sh = video.videoHeight / zoom;
        const sx = (video.videoWidth - sw) / 2;
        const sy = (video.videoHeight - sh) / 2;

        ctx.drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
        const imageData = canvas.toDataURL('image/jpeg', 0.8);
        
        console.log("Image captured, size:", imageData.length);

        // Flash effect
        setIsFlashActive(true);
        setTimeout(() => setIsFlashActive(false), 150);
        
        onCapture(imageData);
      }
    } else {
      console.error("Refs not ready", { video: !!videoRef.current, canvas: !!canvasRef.current });
    }
  };

  return (
    <div className="relative w-full h-full bg-black flex items-center justify-center overflow-hidden">
      {error ? (
        <div className="flex flex-col items-center justify-center p-10 text-center space-y-6">
          <div className="w-20 h-20 glass-dark rounded-3xl flex items-center justify-center text-accent animate-pulse">
            <ShieldAlert className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-display font-bold uppercase tracking-tight">Optical Link Failed</h3>
            <p className="text-sm font-medium opacity-60 max-w-xs mx-auto">{error}</p>
          </div>
          <button 
            onClick={startCamera}
            className="px-8 py-4 glass-accent text-accent font-display font-bold uppercase rounded-2xl hover:scale-105 transition-all"
          >
            Retry Connection
          </button>
        </div>
      ) : (
        <>
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            style={{ transform: `scale(${zoom}) ${facingMode === 'user' ? 'scaleX(-1)' : ''}` }}
            className="w-full h-full object-cover opacity-80 transition-all duration-300 origin-center"
          />
          <canvas ref={canvasRef} className="hidden" />

          {/* Viewfinder Graphics */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Corner Brackets */}
            <div className="absolute top-12 left-12 w-16 h-16 border-t-2 border-l-2 border-accent/40 rounded-tl-3xl" />
            <div className="absolute top-12 right-12 w-16 h-16 border-t-2 border-r-2 border-accent/40 rounded-tr-3xl" />
            <div className="absolute bottom-12 left-12 w-16 h-16 border-b-2 border-l-2 border-accent/40 rounded-bl-3xl" />
            <div className="absolute bottom-12 right-12 w-16 h-16 border-b-2 border-r-2 border-accent/40 rounded-br-3xl" />
            
            {/* Center Crosshair */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center">
              <div className="w-full h-[1px] bg-accent/20" />
              <div className="absolute w-[1px] h-full bg-accent/20" />
              <div className="absolute w-2 h-2 border border-accent/60 rounded-full" />
            </div>

            {/* Scanning Line */}
            <motion.div 
              animate={{ top: ['0%', '100%', '0%'] }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent z-10"
            />
          </div>

          {/* Controls Overlay */}
          <div className="absolute bottom-8 left-0 right-0 px-8 flex items-center justify-between z-20">
            <div className="flex items-center gap-4">
              <div className="flex flex-col gap-2">
                <button 
                  onClick={() => setZoom(prev => Math.min(prev + 0.5, 3))}
                  className="p-3 glass-dark rounded-xl text-white/60 hover:text-accent hover:bg-white/10 transition-all"
                  title="Zoom In"
                >
                  <Plus className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setZoom(prev => Math.max(prev - 0.5, 1))}
                  className="p-3 glass-dark rounded-xl text-white/60 hover:text-accent hover:bg-white/10 transition-all"
                  title="Zoom Out"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>

              <button 
                onClick={toggleFacingMode}
                className="p-4 glass-dark rounded-2xl text-white/60 hover:text-accent hover:bg-white/10 transition-all"
                title="Flip Camera"
              >
                <RefreshCw className="w-5 h-5" />
              </button>

              {onUpload && (
                <label className="p-4 glass-dark rounded-2xl text-white/60 hover:text-accent hover:bg-white/10 transition-all cursor-pointer" title="Upload Image">
                  <ImageIcon className="w-5 h-5" />
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={onUpload}
                  />
                </label>
              )}
            </div>
            
            <button 
              onClick={captureImage}
              disabled={isProcessing}
              title="Capture Screen"
              className={`group relative p-1 rounded-full transition-all ${isProcessing ? 'opacity-50 cursor-not-allowed' : 'hover:scale-110 active:scale-95'}`}
            >
              <div className="w-20 h-20 rounded-full border-4 border-white/20 flex items-center justify-center">
                <div className="w-14 h-14 rounded-full bg-white shadow-[0_0_30px_rgba(255,255,255,0.3)] group-hover:shadow-[0_0_50px_rgba(255,255,255,0.5)] transition-all" />
              </div>
              {isProcessing && (
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border-4 border-t-accent border-r-transparent border-b-transparent border-l-transparent rounded-full"
                />
              )}
            </button>

            <div className="px-6 py-3 glass-dark rounded-2xl border border-white/5 flex items-center gap-3">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-accent">60 FPS</span>
            </div>
          </div>

          {/* Status Labels removed from top */}

          {/* Flash Effect */}
          <AnimatePresence>
            {isFlashActive && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white z-[100]"
              />
            )}
          </AnimatePresence>

          {/* Processing Overlay */}
          <AnimatePresence>
            {isProcessing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 glass-dark backdrop-blur-md z-40 flex flex-col items-center justify-center space-y-8"
              >
                <div className="relative">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="w-32 h-32 border-2 border-accent/20 rounded-full"
                  />
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-t-2 border-accent rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Maximize2 className="w-8 h-8 text-accent animate-pulse" />
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-display font-bold uppercase tracking-[0.2em] text-accent">Analyzing</h3>
                  <p className="text-[10px] font-mono uppercase tracking-widest opacity-40">Extracting semantic layers...</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
};
