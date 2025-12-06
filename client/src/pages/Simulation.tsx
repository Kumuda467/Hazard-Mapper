import { useState, useEffect, useRef } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createEvidenceBundle, EvidenceBundle } from "@/lib/crypto";
import { saveEvidence } from "@/lib/db";
import { Activity, Radar, Radio, Wifi, Download, Play, StopCircle, Database, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import { generatePlaceholderSVG, generateOrGetImage } from "@/lib/image";

export function Simulation() {
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [detectionType, setDetectionType] = useState<'trapped-human' | 'missing-livestock'>('trapped-human');
  const [lastBundle, setLastBundle] = useState<EvidenceBundle | null>(null);
  const [simulationImage, setSimulationImage] = useState<string>(generatePlaceholderSVG("SIMULATION"));
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    loadSimulationImage();
  }, []);

  const loadSimulationImage = async () => {
    try {
      const img = await generateOrGetImage(
        "3D AI hazard detection grid visualization showing radar sweep with thermal imaging overlay detecting trapped human signatures in rubble",
        "sim-detection"
      );
      setSimulationImage(img.url);
    } catch (error) {
      console.error("Error loading simulation image:", error);
    }
  };

  // Radar Animation
  useEffect(() => {
    if (!isRunning || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let angle = 0;
    let animationId: number;

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) / 2 - 10;

      // Fade out
      ctx.fillStyle = "rgba(0, 10, 10, 0.1)";
      ctx.fillRect(0, 0, w, h);

      // Draw Grid
      ctx.strokeStyle = "rgba(0, 240, 255, 0.1)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let r = 50; r < radius; r += 50) {
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
      }
      ctx.moveTo(cx - radius, cy);
      ctx.lineTo(cx + radius, cy);
      ctx.moveTo(cx, cy - radius);
      ctx.lineTo(cx, cy + radius);
      ctx.stroke();

      // Draw Sweep
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      
      const gradient = ctx.createLinearGradient(0, 0, radius, 0);
      gradient.addColorStop(0, "rgba(0, 240, 255, 0)");
      gradient.addColorStop(1, "rgba(0, 240, 255, 0.8)");
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, radius, 0, 0.2);
      ctx.fill();
      ctx.restore();

      // Random Blips
      if (Math.random() > 0.95) {
        const r = Math.random() * radius;
        const a = Math.random() * Math.PI * 2;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        
        ctx.fillStyle = detectionType === 'trapped-human' ? "#00F0FF" : "#FFA500";
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
        
        // Add Log
        addLog(`Signal Detected: ${Math.round(r)}m | Azimuth: ${Math.round(a * 180 / Math.PI)}°`);
      }

      angle += 0.05;
      animationId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animationId);
  }, [isRunning, detectionType]);

  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10));
  };

  const startSimulation = async () => {
    setIsRunning(true);
    addLog(`Starting ${detectionType} simulation...`);
    addLog("Initializing TinyML Model...");
    addLog("Loading sensors...");
    
    // Simulate detection after 3 seconds
    setTimeout(async () => {
      addLog("CONFIDENCE THRESHOLD EXCEEDED (0.87)");
      addLog("Bundling evidence...");
      
      const bundle = await createEvidenceBundle(
        detectionType,
        { lat: 12.9716, lng: 77.5946 },
        0.87
      );
      
      await saveEvidence(bundle);
      setLastBundle(bundle);
      addLog(`Evidence Bundle Signed & Saved: ${bundle.bundle_id.slice(0, 8)}...`);
      
      toast({
        title: "Detection Confirmed",
        description: "Evidence bundle secured in local storage.",
        variant: "default",
        className: "bg-primary/10 border-primary text-primary"
      });
      
      setIsRunning(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Sidebar />
      <Header />
      
      <main className="pl-20 pt-16 min-h-screen p-6">
        <div className="max-w-[1600px] mx-auto space-y-6">
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-display font-bold text-white mb-2">
                SIMULATION <span className="text-primary text-glow">PLAYGROUND</span>
              </h1>
              <p className="text-muted-foreground">
                Test TinyML inference engine with synthetic sensor data.
              </p>
            </div>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/30">
                <Wifi className="w-3 h-3 mr-1" /> OFFLINE READY
              </Badge>
              <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/30">
                <Activity className="w-3 h-3 mr-1" /> MODEL LOADED
              </Badge>
            </div>
          </div>

          {/* Hero Section with Image */}
          <Card className="bg-black/60 border-white/10 overflow-hidden group hover:border-primary/30 transition-colors">
            <div className="relative h-64 overflow-hidden">
              {simulationImage && (
                <img 
                  src={simulationImage} 
                  alt="AI Detection Simulation" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end">
                <div className="p-6 w-full">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className="bg-primary/20 text-primary border border-primary/50">AI Detection</Badge>
                    <Badge className="bg-blue-500/20 text-blue-300 border border-blue-500/50">TinyML Inference</Badge>
                    <Badge className="bg-purple-500/20 text-purple-300 border border-purple-500/50">Real-time Analysis</Badge>
                  </div>
                  <h2 className="text-xl font-bold text-white">Live Detection Testing</h2>
                  <p className="text-sm text-gray-300 mt-1">Train and test AI models on synthetic disaster scenarios</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Controls & Radar */}
            <Card className="lg:col-span-8 bg-black/60 border-white/10 p-6 relative overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
                
                {/* Controls */}
                <div className="space-y-6">
                  <div>
                    <label className="text-xs font-tech text-muted-foreground uppercase tracking-wider block mb-3">
                      Detection Scenario
                    </label>
                    <div className="flex flex-col gap-2">
                      <Button 
                        variant={detectionType === 'trapped-human' ? "default" : "outline"}
                        className={cn(
                          "justify-start font-tech tracking-wide",
                          detectionType === 'trapped-human' ? "bg-primary text-black hover:bg-primary/90" : "border-white/20 text-white hover:bg-white/10"
                        )}
                        onClick={() => setDetectionType('trapped-human')}
                      >
                        <UserIcon className="w-4 h-4 mr-2" />
                        TRAPPED HUMAN
                      </Button>
                      <Button 
                        variant={detectionType === 'missing-livestock' ? "default" : "outline"}
                        className={cn(
                          "justify-start font-tech tracking-wide",
                          detectionType === 'missing-livestock' ? "bg-yellow-500 text-black hover:bg-yellow-500/90" : "border-white/20 text-white hover:bg-white/10"
                        )}
                        onClick={() => setDetectionType('missing-livestock')}
                      >
                        <Radar className="w-4 h-4 mr-2" />
                        MISSING LIVESTOCK
                      </Button>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-tech text-muted-foreground uppercase tracking-wider block mb-3">
                      Simulation Control
                    </label>
                    <Button 
                      className="w-full h-12 text-lg font-display tracking-widest bg-red-500 hover:bg-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                      onClick={isRunning ? () => setIsRunning(false) : startSimulation}
                      disabled={isRunning && lastBundle === null}
                    >
                      {isRunning ? (
                        <>
                          <StopCircle className="w-5 h-5 mr-2 animate-pulse" /> ABORT SCAN
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5 mr-2" /> RUN SIMULATION
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <h4 className="text-xs font-tech text-primary mb-2 flex items-center gap-2">
                      <Radio className="w-3 h-3" /> ACTIVE SENSORS
                    </h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Micro-Vibration</span>
                        <span className="text-green-500">ONLINE</span>
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>RF Spectrum</span>
                        <span className="text-green-500">ONLINE</span>
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Thermal Imaging</span>
                        <span className="text-green-500">ONLINE</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Radar Visualization */}
                <div className="md:col-span-2 flex items-center justify-center bg-black/80 rounded-xl border border-white/10 relative aspect-square md:aspect-auto">
                  <canvas 
                    ref={canvasRef} 
                    width={400} 
                    height={400} 
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-4 right-4 text-xs font-mono text-primary">
                    RADAR_MODE: ACTIVE_SCAN
                  </div>
                </div>
              </div>
            </Card>

            {/* Logs & Evidence */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Realtime Logs */}
              <Card className="bg-black/60 border-white/10 p-4 h-[300px] flex flex-col">
                <h3 className="text-sm font-display text-white mb-4 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" />
                  SYSTEM LOGS
                </h3>
                <div className="flex-1 overflow-y-auto font-mono text-xs space-y-2 pr-2 custom-scrollbar">
                  {logs.map((log, i) => (
                    <div key={i} className="text-white/70 border-l-2 border-white/10 pl-2 py-1">
                      {log}
                    </div>
                  ))}
                  {logs.length === 0 && (
                    <div className="text-white/30 italic">System ready. Awaiting command...</div>
                  )}
                </div>
              </Card>

              {/* Generated Evidence Bundle */}
              <Card className="bg-black/60 border-white/10 p-4 relative overflow-hidden">
                <h3 className="text-sm font-display text-white mb-4 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-primary" />
                  EVIDENCE BUNDLE
                </h3>
                
                {lastBundle ? (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                    <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-green-400 font-tech">BUNDLE_ID</span>
                        <span className="text-[10px] text-muted-foreground font-mono">{lastBundle.bundle_id.slice(0, 8)}...</span>
                      </div>
                      <div className="text-xs text-white/80 font-mono break-all">
                        SIG: {lastBundle.signature.slice(0, 32)}...
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" className="w-full text-xs border-white/20 hover:bg-white/10">
                        <Database className="w-3 h-3 mr-2" />
                        VIEW JSON
                      </Button>
                      <Button variant="outline" className="w-full text-xs border-primary/30 text-primary hover:bg-primary/10">
                        <Download className="w-3 h-3 mr-2" />
                        EXPORT
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="h-32 flex items-center justify-center border-2 border-dashed border-white/10 rounded-lg text-muted-foreground text-xs">
                    NO DATA GENERATED
                  </div>
                )}
              </Card>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

function UserIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
