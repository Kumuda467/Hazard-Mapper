import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Heart, Thermometer, Droplets, Waves, Zap } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { useState, useEffect } from 'react';
import { generateOrGetImage, generatePlaceholderSVG } from '@/lib/image';

const mockVitalsData = Array.from({ length: 20 }, (_, i) => ({
  time: `${i}s`,
  heartRate: 60 + Math.random() * 40,
  temp: 36 + Math.random() * 1.5,
  stress: 20 + Math.random() * 60
}));

const mockSoilData = Array.from({ length: 20 }, (_, i) => ({
  time: `${i}s`,
  moisture: 40 + Math.random() * 20,
  conductivity: 10 + Math.random() * 5
}));

export function Sensors() {
  const [sensorsImage, setSensorsImage] = useState<string>(generatePlaceholderSVG(1200, 300));

  useEffect(() => {
    const loadImage = async () => {
      const image = await generateOrGetImage("Biometric sensors monitoring vitals and environmental data in disaster zones");
      setSensorsImage(image);
    };
    loadImage();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Sidebar />
      <Header />
      
      <main className="pl-20 pt-16 min-h-screen p-6">
        <div className="max-w-[1600px] mx-auto space-y-6">
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-display font-bold text-white mb-2">
                BIO <span className="text-primary text-glow">SENSORS</span>
              </h1>
              <p className="text-muted-foreground">
                Real-time Physiological & Environmental Telemetry
              </p>
            </div>
            <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/30 animate-pulse">
              <Activity className="w-3 h-3 mr-2" /> LIVE FEED
            </Badge>
          </div>

          {/* Hero Section with Image */}
          <Card className="bg-black/60 border-white/10 overflow-hidden group hover:border-primary/30 transition-colors">
            <div className="relative h-64 overflow-hidden">
              {sensorsImage && (
                <img 
                  src={sensorsImage} 
                  alt="Biometric Sensors Monitoring" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end">
                <div className="p-6 w-full">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className="bg-red-500/20 text-red-300 border border-red-500/50">Vital Signs</Badge>
                    <Badge className="bg-blue-500/20 text-blue-300 border border-blue-500/50">Environmental</Badge>
                    <Badge className="bg-orange-500/20 text-orange-300 border border-orange-500/50">Real-time Monitoring</Badge>
                  </div>
                  <h2 className="text-xl font-bold text-white">Sensor Network Status</h2>
                  <p className="text-sm text-gray-300 mt-1">Track survivor vitals and environmental conditions from deployed sensor mesh</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Survivor Vitals */}
            <Card className="bg-black/60 border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-white flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  DETECTED SURVIVOR VITALS (ESTIMATED)
                </h3>
                <div className="text-xs font-mono text-muted-foreground">ID: SURV-X92</div>
              </div>
              
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockVitalsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={10} tick={{fill: 'rgba(255,255,255,0.3)'}} />
                    <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} tick={{fill: 'rgba(255,255,255,0.3)'}} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Line type="monotone" dataKey="heartRate" stroke="#ef4444" strokeWidth={2} dot={false} activeDot={{ r: 4 }} name="Heart Rate (BPM)" />
                    <Line type="monotone" dataKey="stress" stroke="#eab308" strokeWidth={2} dot={false} name="Stress Level" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="p-3 bg-red-500/10 rounded border border-red-500/20 text-center">
                  <div className="text-xs text-red-400 uppercase font-bold mb-1">Avg Heart Rate</div>
                  <div className="text-2xl text-white font-display">84 <span className="text-xs text-muted-foreground">BPM</span></div>
                </div>
                <div className="p-3 bg-yellow-500/10 rounded border border-yellow-500/20 text-center">
                  <div className="text-xs text-yellow-400 uppercase font-bold mb-1">Body Temp</div>
                  <div className="text-2xl text-white font-display">36.8 <span className="text-xs text-muted-foreground">°C</span></div>
                </div>
                <div className="p-3 bg-blue-500/10 rounded border border-blue-500/20 text-center">
                  <div className="text-xs text-blue-400 uppercase font-bold mb-1">Respiration</div>
                  <div className="text-2xl text-white font-display">18 <span className="text-xs text-muted-foreground">RPM</span></div>
                </div>
              </div>
            </Card>

            {/* Environmental Data */}
            <Card className="bg-black/60 border-white/10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-white flex items-center gap-2">
                  <Waves className="w-5 h-5 text-cyan-500" />
                  SOIL CONDUCTIVITY & MOISTURE
                </h3>
                <div className="text-xs font-mono text-muted-foreground">SENSOR: GEOSCAN-04</div>
              </div>
              
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={mockSoilData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" fontSize={10} />
                    <YAxis stroke="rgba(255,255,255,0.3)" fontSize={10} />
                    <Tooltip contentStyle={{ backgroundColor: '#000', borderColor: '#333', color: '#fff' }} />
                    <Area type="monotone" dataKey="moisture" stroke="#06b6d4" fill="rgba(6, 182, 212, 0.2)" name="Moisture %" />
                    <Area type="monotone" dataKey="conductivity" stroke="#8b5cf6" fill="rgba(139, 92, 246, 0.2)" name="Conductivity (mS/m)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="flex items-center gap-4 p-3 bg-cyan-500/10 rounded border border-cyan-500/20">
                  <Droplets className="w-8 h-8 text-cyan-500" />
                  <div>
                    <div className="text-xs text-cyan-400 uppercase font-bold">Soil Saturation</div>
                    <div className="text-xl text-white font-display">87% <span className="text-xs text-red-400 ml-1">CRITICAL</span></div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 bg-purple-500/10 rounded border border-purple-500/20">
                  <Zap className="w-8 h-8 text-purple-500" />
                  <div>
                    <div className="text-xs text-purple-400 uppercase font-bold">Elec. Conductivity</div>
                    <div className="text-xl text-white font-display">12.4 <span className="text-xs text-muted-foreground">mS/m</span></div>
                  </div>
                </div>
              </div>
            </Card>

          </div>
        </div>
      </main>
    </div>
  );
}
