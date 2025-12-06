import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { HazardMap } from "@/components/map/HazardMap";
import { Card } from "@/components/ui/card";
import { AlertTriangle, Activity, Users, LocateFixed, Wind, Globe } from "lucide-react";
import heroImage from "@assets/generated_images/futuristic_holographic_command_center_background.png";
import { AIAnalysisPanel } from "@/components/dashboard/AIAnalysisPanel";

export function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Sidebar />
      <Header />
      
      <main className="pl-20 pt-16 min-h-screen">
        <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
          
          {/* Hero / Status Overview */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[400px]">
            {/* Main Stats / Welcome */}
            <Card className="lg:col-span-8 relative overflow-hidden border-primary/20 bg-black/50 group">
              <div className="absolute inset-0 z-0">
                <img 
                  src={heroImage} 
                  alt="Command Center" 
                  className="w-full h-full object-cover opacity-40 mix-blend-screen group-hover:scale-105 transition-transform duration-1000" 
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
              </div>
              
              <div className="relative z-10 p-8 h-full flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/40 text-red-400 text-xs font-tech tracking-widest mb-4 w-fit animate-pulse">
                  <AlertTriangle className="w-3 h-3" />
                  CRITICAL ALERT: SILENT ZONE DETECTED
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 leading-tight">
                  EARTH-BIOMETRIC <br />
                  <span className="text-primary text-glow">SURVEILLANCE ACTIVE</span>
                </h2>
                <p className="text-muted-foreground max-w-md text-lg">
                  Scanning for biological signatures in zero-comms zones. 
                  Micro-vibration and EM field analysis in progress.
                </p>
                
                <div className="mt-8 flex gap-4">
                  <div className="px-6 py-3 bg-primary/10 border border-primary/30 rounded hover:bg-primary/20 transition-colors cursor-pointer">
                    <span className="font-tech text-primary tracking-wider font-bold">INITIATE RESCUE</span>
                  </div>
                  <div className="px-6 py-3 bg-white/5 border border-white/10 rounded hover:bg-white/10 transition-colors cursor-pointer">
                    <span className="font-tech text-white tracking-wider">VIEW REPORT</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <div className="lg:col-span-4 grid grid-rows-3 gap-4">
              <Card className="bg-black/40 border-white/10 p-4 flex items-center justify-between hover:border-primary/50 transition-colors group">
                <div>
                  <p className="text-muted-foreground text-xs font-tech uppercase tracking-wider">Lives Detected</p>
                  <h3 className="text-3xl font-display text-white mt-1 group-hover:text-primary transition-colors">1,248</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                  <Users className="w-6 h-6 text-primary" />
                </div>
              </Card>

              <Card className="bg-black/40 border-white/10 p-4 flex items-center justify-between hover:border-red-500/50 transition-colors group">
                <div>
                  <p className="text-muted-foreground text-xs font-tech uppercase tracking-wider">Active Hazards</p>
                  <h3 className="text-3xl font-display text-white mt-1 group-hover:text-red-500 transition-colors">07</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
                </div>
              </Card>

              <Card className="bg-black/40 border-white/10 p-4 flex items-center justify-between hover:border-green-500/50 transition-colors group">
                <div>
                  <p className="text-muted-foreground text-xs font-tech uppercase tracking-wider">Sensor Grid</p>
                  <h3 className="text-3xl font-display text-white mt-1 group-hover:text-green-500 transition-colors">98.4%</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20">
                  <Activity className="w-6 h-6 text-green-500" />
                </div>
              </Card>
            </div>
          </section>

          {/* Main Dashboard Grid */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
            
            {/* Map Section */}
            <div className="lg:col-span-2 h-full flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  LIVE HAZARD TRACKING
                </h3>
                <div className="flex gap-2">
                  <span className="text-xs font-tech text-primary border border-primary/30 px-2 py-1 rounded bg-primary/5">REAL-TIME</span>
                </div>
              </div>
              <HazardMap />
              <AIAnalysisPanel />
            </div>

            {/* Side Panel / Feed */}
            <div className="h-full flex flex-col gap-4">
              <h3 className="font-display text-lg text-white flex items-center gap-2">
                <LocateFixed className="w-5 h-5 text-yellow-500" />
                RECENT DETECTIONS
              </h3>
              
              <div className="flex-1 bg-black/20 border border-white/10 rounded-xl p-4 overflow-hidden flex flex-col gap-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="p-3 bg-white/5 border border-white/5 rounded hover:bg-white/10 transition-colors cursor-pointer group">
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs font-bold font-tech text-primary">SIGNAL #{2930 + i}</span>
                      <span className="text-[10px] text-muted-foreground">2m ago</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-black/50 flex items-center justify-center">
                        <Activity className="w-4 h-4 text-green-500 animate-pulse" />
                      </div>
                      <div>
                        <p className="text-sm text-white font-medium">Weak Bio-Pulse Detected</p>
                        <p className="text-xs text-muted-foreground">Zone 4B • 85% Confidence</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Card className="p-4 bg-gradient-to-br from-blue-900/20 to-black border-blue-500/30">
                 <div className="flex items-center gap-3 mb-2">
                   <Wind className="w-5 h-5 text-blue-400" />
                   <h4 className="font-display text-blue-100">Weather Alert</h4>
                 </div>
                 <p className="text-xs text-blue-200/70">
                   Heavy rainfall expected in Sector 7. Flood risk increasing by 15% in next 2 hours.
                 </p>
              </Card>
            </div>

          </section>
        </div>
      </main>
    </div>
  );
}
