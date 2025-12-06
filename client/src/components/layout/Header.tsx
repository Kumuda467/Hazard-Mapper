import { useState } from "react";
import { Wifi, WifiOff, Battery, Globe, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { VoiceCommandDialog } from "@/components/ui/voice-command-dialog";

export function Header() {
  const [voiceDialogOpen, setVoiceDialogOpen] = useState(false);
  return (
    <header className="fixed top-0 left-20 right-0 h-16 bg-black/80 backdrop-blur-md border-b border-white/10 z-40 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-display font-bold tracking-wider text-white">
          LIFE<span className="text-primary text-glow">TRACE+</span>
        </h1>
        <div className="h-6 w-[1px] bg-white/20 mx-2" />
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
          <Globe className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-xs font-tech text-primary tracking-wide">GIS ACTIVE</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 font-tech text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Wifi className="w-4 h-4 text-green-500" />
            <span>MESH: ONLINE</span>
          </div>
          <div className="flex items-center gap-2">
            <Battery className="w-4 h-4 text-yellow-500" />
            <span>PWR: 87%</span>
          </div>
        </div>

        <Button 
          onClick={() => setVoiceDialogOpen(true)}
          variant="outline" 
          size="sm" 
          className="border-primary/30 text-primary hover:bg-primary/10 hover:text-primary font-tech uppercase tracking-wider"
        >
          <Mic className="w-4 h-4 mr-2" />
          Voice Command
        </Button>
        
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center">
          <span className="font-display text-xs font-bold">OP</span>
        </div>
      </div>

      <VoiceCommandDialog isOpen={voiceDialogOpen} onOpenChange={setVoiceDialogOpen} />
    </header>
  );
}
