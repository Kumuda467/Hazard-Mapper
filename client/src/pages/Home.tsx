import { useState, useEffect } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Activity, Users, LocateFixed, Wind, Globe, Zap, MapPin, Radio, RefreshCw } from "lucide-react";
import { generatePlaceholderSVG, generateOrGetImage } from "@/lib/image";
import { useToast } from "@/hooks/use-toast";

export function Home() {
  const [heroImage, setHeroImage] = useState<string>(generatePlaceholderSVG("LIFETRACE+"));
  const [featureImages, setFeatureImages] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadImages();
  }, []);

  const loadImages = async () => {
    try {
      setIsLoading(true);
      
      // Load hero image
      const heroImg = await generateOrGetImage(
        "A futuristic GIS command center with holographic maps showing hazard zones, neon teal overlays detecting survivors in a disaster zone, cyberpunk aesthetic, high tech",
        "hero-home"
      );
      setHeroImage(heroImg.url);

      // Load feature images
      const features = [
        { key: "detection", prompt: "3D AI hazard detection visualization with glowing radar grid and thermal imaging overlay showing human detection" },
        { key: "map", prompt: "Satellite view of flooded rural area with GIS hazard layer overlays marked in neon teal for danger zones" },
        { key: "voice", prompt: "Abstract visualization of sound waves and multilingual text in glowing neon for AI voice synthesis system" },
        { key: "mesh", prompt: "Network nodes connected with glowing lines showing P2P mesh communication between rescue teams" },
      ];

      for (const feature of features) {
        const img = await generateOrGetImage(feature.prompt, feature.key);
        setFeatureImages((prev) => ({ ...prev, [feature.key]: img.url }));
      }

      toast({
        title: "Images Loaded",
        description: "All visual assets are ready for display.",
      });
    } catch (error) {
      console.error("Error loading images:", error);
      toast({
        title: "Note",
        description: "Using placeholder images. Add OPENAI_API_KEY for DALL-E 3 integration.",
        variant: "default",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-foreground font-sans selection:bg-primary/30">
      <Sidebar />
      <Header />

      <main className="pl-20 pt-16 min-h-screen">
        <div className="p-6 space-y-6 max-w-[1600px] mx-auto">
          {/* Hero Section with Image */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-8 relative overflow-hidden border-primary/20 bg-black/50 group h-[400px]">
              <div className="absolute inset-0 z-0">
                <img
                  src={heroImage}
                  alt="LifeTrace+ Command Center"
                  className="w-full h-full object-cover opacity-60 mix-blend-screen group-hover:opacity-80 transition-opacity duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
              </div>

              <div className="relative z-10 p-8 h-full flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/40 text-red-400 text-xs font-tech tracking-widest mb-4 w-fit animate-pulse">
                  <AlertTriangle className="w-3 h-3" />
                  CRITICAL ALERT: HAZARD ZONE DETECTED
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 leading-tight">
                  EARTH-BIOMETRIC <br />
                  <span className="text-primary text-glow">GIS SURVEILLANCE</span>
                </h2>
                <p className="text-muted-foreground max-w-md text-lg mb-6">
                  Advanced passive detection system using micro-vibrations, thermal imaging, and EM field analysis for finding survivors in zero-comms zones.
                </p>

                <div className="flex gap-4">
                  <Button className="bg-primary text-black hover:bg-primary/90 font-tech">INITIATE RESCUE</Button>
                  <Button variant="outline" className="border-white/20 hover:bg-white/5 font-tech">VIEW REPORT</Button>
                </div>
              </div>
            </Card>

            {/* Status Cards */}
            <div className="lg:col-span-4 grid grid-cols-1 gap-4">
              <Card className="bg-slate-900/50 border-white/10 p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                    <h3 className="font-tech text-white text-sm">ACTIVE ZONES</h3>
                  </div>
                  <Badge className="bg-red-500/20 text-red-400">12</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Hazard regions requiring immediate attention</p>
              </Card>

              <Card className="bg-slate-900/50 border-white/10 p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-green-400" />
                    <h3 className="font-tech text-white text-sm">SURVIVORS</h3>
                  </div>
                  <Badge className="bg-green-500/20 text-green-400">47</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Detected through passive sensing</p>
              </Card>

              <Card className="bg-slate-900/50 border-white/10 p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Radio className="w-5 h-5 text-blue-400" />
                    <h3 className="font-tech text-white text-sm">MESH STATUS</h3>
                  </div>
                  <Badge className="bg-blue-500/20 text-blue-400">ONLINE</Badge>
                </div>
                <p className="text-xs text-muted-foreground">8 nodes, 100% coverage</p>
              </Card>
            </div>
          </section>

          {/* Features Grid with Images and Descriptions */}
          <section className="space-y-4">
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-2">CORE CAPABILITIES</h2>
              <p className="text-muted-foreground text-sm font-tech">Advanced tools for disaster response and survivor detection</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Detection Feature */}
              <Card className="bg-slate-900/50 border-white/10 overflow-hidden group hover:border-primary/50 transition-all">
                <div className="relative h-48 overflow-hidden bg-slate-800">
                  {featureImages.detection && (
                    <img
                      src={featureImages.detection}
                      alt="AI Detection System"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Zap className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold text-white">AI Hazard Detection</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    TinyML-powered passive detection using micro-vibrations, thermal signatures, and EM field anomalies. Runs offline with 87% accuracy on mid-range devices.
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">Thermal</Badge>
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">Micro-Vibration</Badge>
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">EM Field</Badge>
                  </div>
                </div>
              </Card>

              {/* Map Feature */}
              <Card className="bg-slate-900/50 border-white/10 overflow-hidden group hover:border-primary/50 transition-all">
                <div className="relative h-48 overflow-hidden bg-slate-800">
                  {featureImages.map && (
                    <img
                      src={featureImages.map}
                      alt="GIS Mapping"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold text-white">GIS Hazard Mapping</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Offline-capable mapping with cached satellite tiles. Real-time hazard zone visualization, route safety scoring, and GPS tracking for rescue operations.
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">Offline-First</Badge>
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">Real-Time</Badge>
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">Cached Tiles</Badge>
                  </div>
                </div>
              </Card>

              {/* Voice Feature */}
              <Card className="bg-slate-900/50 border-white/10 overflow-hidden group hover:border-primary/50 transition-all">
                <div className="relative h-48 overflow-hidden bg-slate-800">
                  {featureImages.voice && (
                    <img
                      src={featureImages.voice}
                      alt="AI Voice System"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Radio className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold text-white">Multilingual AI Voice</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Natural language synthesis in Hindi, Tamil, Telugu, Kannada, and Marathi. Offline voice guidance with Web Speech API fallback for emergency communications.
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">5+ Languages</Badge>
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">Offline</Badge>
                  </div>
                </div>
              </Card>

              {/* Mesh Network Feature */}
              <Card className="bg-slate-900/50 border-white/10 overflow-hidden group hover:border-primary/50 transition-all">
                <div className="relative h-48 overflow-hidden bg-slate-800">
                  {featureImages.mesh && (
                    <img
                      src={featureImages.mesh}
                      alt="Mesh Network"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Globe className="w-5 h-5 text-primary" />
                    <h3 className="text-lg font-bold text-white">P2P Mesh Network</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Decentralized mesh networking for offline-first communication. Connects rescue teams, drones, and command centers during network outages with WebRTC and WebSocket tunneling.
                  </p>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">Decentralized</Badge>
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">WebRTC</Badge>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          {/* Key Statistics */}
          <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="bg-slate-900/50 border-primary/20 p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">87%</div>
              <p className="text-sm text-muted-foreground">AI Detection Accuracy</p>
            </Card>
            <Card className="bg-slate-900/50 border-primary/20 p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">300ms</div>
              <p className="text-sm text-muted-foreground">Inference Speed</p>
            </Card>
            <Card className="bg-slate-900/50 border-primary/20 p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <p className="text-sm text-muted-foreground">Offline Capable</p>
            </Card>
            <Card className="bg-slate-900/50 border-primary/20 p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">5+</div>
              <p className="text-sm text-muted-foreground">Languages Supported</p>
            </Card>
          </section>

          {/* Loading Indicator */}
          {isLoading && (
            <div className="fixed bottom-6 right-6">
              <Card className="bg-slate-900/90 border-primary/30 p-4 flex items-center gap-3">
                <RefreshCw className="w-4 h-4 text-primary animate-spin" />
                <span className="text-sm text-muted-foreground">Loading imagery...</span>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
