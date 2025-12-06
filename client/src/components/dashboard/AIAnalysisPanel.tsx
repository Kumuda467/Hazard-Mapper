import { Card } from "@/components/ui/card";
import { Cpu, Database, Network } from "lucide-react";
import { useEffect, useState } from "react";

export function AIAnalysisPanel() {
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    const logs = [
      "Analyzing soil conductivity distortion...",
      "Micro-vibration frequency: 12Hz - HUMAN SIGNATURE",
      "Triangulating bio-EM pulse source...",
      "Rejecting thermal noise...",
      "Satellite raster layer overlay complete.",
      "Calculating flood depth velocity...",
      "Livestock biological rhythm detected (Bovine).",
      "P2P Mesh Network: Node #482 connected.",
    ];

    let i = 0;
    const interval = setInterval(() => {
      setLog(prev => [logs[i % logs.length], ...prev].slice(0, 5));
      i++;
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="bg-black/60 border-primary/20 p-4 mt-2 h-[150px] overflow-hidden flex gap-4">
      <div className="w-1/3 border-r border-white/10 pr-4 flex flex-col justify-between">
        <h4 className="font-display text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          <Cpu className="w-4 h-4 text-primary" />
          Edge Inference
        </h4>
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-tech">
            <span className="text-white">Model Load</span>
            <span className="text-green-500">92%</span>
          </div>
          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[92%] animate-pulse" />
          </div>
          
          <div className="flex justify-between text-xs font-tech mt-2">
            <span className="text-white">Latency</span>
            <span className="text-primary">12ms</span>
          </div>
        </div>
      </div>

      <div className="w-2/3 font-mono text-xs space-y-1">
        <h4 className="font-display text-xs text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
          <Database className="w-4 h-4 text-primary" />
          System Log
        </h4>
        {log.map((line, idx) => (
          <div key={idx} className="flex gap-2 animate-in slide-in-from-left-2 fade-in duration-300">
            <span className="text-primary/50">[{new Date().toLocaleTimeString()}]</span>
            <span className={idx === 0 ? "text-white font-bold" : "text-white/60"}>
              {idx === 0 ? "> " : "  "} {line}
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
}
