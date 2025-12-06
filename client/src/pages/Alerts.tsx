import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle, CloudRain, Waves, AlertOctagon, MapPin, Clock, Activity } from "lucide-react";
import { useState, useEffect } from "react";
import { generateOrGetImage, generatePlaceholderSVG } from '@/lib/image';

interface Alert {
  id: string;
  type: "CRITICAL" | "WARNING" | "INFO";
  category: "FLOOD" | "LANDSLIDE" | "BIO" | "SYSTEM";
  title: string;
  description: string;
  location: string;
  time: string;
  resolved: boolean;
}

export function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: "A1",
      type: "CRITICAL",
      category: "LANDSLIDE",
      title: "Slope Instability Detected",
      description: "Seismic sensors indicate 85% probability of slip in Sector 4C. Evacuate immediately.",
      location: "Sector 4C (11.01, 76.95)",
      time: "2 mins ago",
      resolved: false
    },
    {
      id: "A2",
      type: "CRITICAL",
      category: "FLOOD",
      title: "Rapid Water Level Rise",
      description: "River gauge RG-204 reports +1.5m surge in last 10 mins.",
      location: "River Bank Zone A",
      time: "15 mins ago",
      resolved: false
    },
    {
      id: "A3",
      type: "WARNING",
      category: "BIO",
      title: "Weak Bio-Signal Cluster",
      description: "Multiple faint heartbeats detected under debris. Requires drone confirmation.",
      location: "Zone B-12",
      time: "45 mins ago",
      resolved: false
    },
    {
      id: "A4",
      type: "INFO",
      category: "SYSTEM",
      title: "Mesh Node Battery Low",
      description: "Relay Node R-04 at 12% battery. Solar charging inactive.",
      location: "Grid 7",
      time: "1 hour ago",
      resolved: true
    }
  ]);

  const resolveAlert = (id: string) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, resolved: true } : a));
  };

  const [alertsImage, setAlertsImage] = useState<string>(generatePlaceholderSVG(1200, 300));

  useEffect(() => {
    const loadImage = async () => {
      const image = await generateOrGetImage("Real-time disaster alert system showing critical hazard warnings");
      setAlertsImage(image);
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
                SYSTEM <span className="text-primary text-glow">ALERTS</span>
              </h1>
              <p className="text-muted-foreground">
                Critical Hazard Warnings & Operational Notifications
              </p>
            </div>
            <div className="flex gap-2">
               <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/30">
                 {alerts.filter(a => !a.resolved && a.type === 'CRITICAL').length} CRITICAL
               </Badge>
               <Badge variant="outline" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/30">
                 {alerts.filter(a => !a.resolved && a.type === 'WARNING').length} WARNINGS
               </Badge>
            </div>
          </div>

          {/* Hero Section with Image */}
          <Card className="bg-black/60 border-white/10 overflow-hidden group hover:border-primary/30 transition-colors">
            <div className="relative h-64 overflow-hidden">
              {alertsImage && (
                <img 
                  src={alertsImage} 
                  alt="System Alerts Dashboard" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end">
                <div className="p-6 w-full">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className="bg-red-500/20 text-red-300 border border-red-500/50">Critical Alerts</Badge>
                    <Badge className="bg-yellow-500/20 text-yellow-300 border border-yellow-500/50">Warnings</Badge>
                    <Badge className="bg-blue-500/20 text-blue-300 border border-blue-500/50">Real-time Monitoring</Badge>
                  </div>
                  <h2 className="text-xl font-bold text-white">Hazard Alert System</h2>
                  <p className="text-sm text-gray-300 mt-1">Instant notifications for critical hazards requiring immediate action</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            {alerts.map((alert) => (
              <Card 
                key={alert.id} 
                className={`p-6 border transition-all duration-300 ${
                  alert.resolved 
                    ? "bg-black/20 border-white/5 opacity-60 grayscale" 
                    : alert.type === 'CRITICAL' 
                      ? "bg-red-950/10 border-red-500/50 shadow-[0_0_20px_rgba(220,38,38,0.1)]" 
                      : alert.type === 'WARNING'
                        ? "bg-yellow-950/10 border-yellow-500/50"
                        : "bg-black/40 border-white/10"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                      alert.type === 'CRITICAL' ? "bg-red-500/20 text-red-500" : 
                      alert.type === 'WARNING' ? "bg-yellow-500/20 text-yellow-500" : 
                      "bg-blue-500/20 text-blue-500"
                    }`}>
                      {alert.category === 'LANDSLIDE' && <AlertOctagon className="w-6 h-6" />}
                      {alert.category === 'FLOOD' && <CloudRain className="w-6 h-6" />}
                      {alert.category === 'BIO' && <Activity className="w-6 h-6" />}
                      {alert.category === 'SYSTEM' && <Waves className="w-6 h-6" />}
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className={`text-lg font-display font-bold ${alert.resolved ? "text-white" : "text-white"}`}>
                          {alert.title}
                        </h3>
                        {!alert.resolved && (
                          <Badge className={`${
                            alert.type === 'CRITICAL' ? "bg-red-500 text-white" : 
                            alert.type === 'WARNING' ? "bg-yellow-500 text-black" : 
                            "bg-blue-500 text-white"
                          }`}>
                            {alert.type}
                          </Badge>
                        )}
                        {alert.resolved && <Badge variant="outline" className="text-green-500 border-green-500">RESOLVED</Badge>}
                      </div>
                      <p className="text-muted-foreground text-sm mb-3 max-w-2xl">
                        {alert.description}
                      </p>
                      
                      <div className="flex items-center gap-6 text-xs font-mono text-white/60">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-3 h-3" /> {alert.location}
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-3 h-3" /> {alert.time}
                        </div>
                      </div>
                    </div>
                  </div>

                  {!alert.resolved && (
                    <Button 
                      onClick={() => resolveAlert(alert.id)}
                      variant="outline" 
                      className="border-green-500/30 text-green-500 hover:bg-green-500/10"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      ACKNOWLEDGE
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}
