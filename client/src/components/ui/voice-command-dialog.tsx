import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Volume2, Mic, Play, Square, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface VoiceMessage {
  id: string;
  text: string;
  isAI: boolean;
  timestamp: Date;
}

interface VoiceCommandDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const AI_VOICE_MESSAGES = [
  "Welcome to LifeTrace+. Ready for deployment.",
  "Initializing hazard detection system. All sensors online.",
  "Current mission: Search and rescue operations. Standing by.",
  "GIS mapping layers active. Zone analysis complete.",
  "Alert level elevated. Processing incoming signals.",
  "Mesh network stable. All nodes reporting.",
  "Evidence bundle compiled and secured. Ready for transmission.",
  "System nominal. Awaiting user command.",
];

export function VoiceCommandDialog({ isOpen, onOpenChange }: VoiceCommandDialogProps) {
  const [language, setLanguage] = useState<string>("en-US");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState<VoiceMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const synth = useRef(typeof window !== "undefined" ? window.speechSynthesis : null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const speakText = (text: string, isInitial = false) => {
    if (!synth.current) {
      console.error("Speech synthesis not available");
      return;
    }

    // Stop any ongoing speech
    synth.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Get available voices
    const voices = synth.current.getVoices();
    if (voices.length > 0) {
      const langCode = language.split("-")[0];
      const voice = voices.find(v => v.lang.startsWith(langCode)) || voices[0];
      utterance.voice = voice;
    }

    setIsSpeaking(true);

    utterance.onstart = () => {
      console.log("AI speaking:", text);
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      console.log("AI finished speaking");
      setIsSpeaking(false);
    };

    utterance.onerror = (event) => {
      console.error("Speech error:", event.error);
      setIsSpeaking(false);
    };

    // Add visual feedback - add message immediately
    if (!isInitial) {
      const messageId = Date.now().toString();
      setMessages((prev) => [
        ...prev,
        {
          id: messageId,
          text: text,
          isAI: true,
          timestamp: new Date(),
        },
      ]);
    }

    console.log("Starting speech synthesis for:", text);
    synth.current.speak(utterance);
  };

  const handleGreeting = () => {
    const greeting = "Greetings. LifeTrace+ system online and ready for operations.";
    speakText(greeting);
  };

  const handleSystemStatus = () => {
    const status =
      "All systems nominal. Hazard detection active. Mesh network connected. Evidence database synchronized. Ready for deployment.";
    speakText(status);
  };

  const handleRandomMessage = () => {
    const randomMsg = AI_VOICE_MESSAGES[Math.floor(Math.random() * AI_VOICE_MESSAGES.length)];
    speakText(randomMsg);
  };

  const handleCustomMessage = () => {
    if (inputMessage.trim()) {
      speakText(inputMessage);
      setInputMessage("");
    }
  };

  const stopSpeaking = () => {
    if (synth.current) {
      synth.current.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-slate-950 border-white/10">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Mic className="w-6 h-6 text-primary animate-pulse" />
            <div>
              <DialogTitle className="text-white font-tech">AI VOICE COMMAND</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Interact with the LifeTrace+ AI system via voice synthesis
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Language Selector */}
          <div className="space-y-2">
            <label className="text-sm font-tech text-white">Voice Language</label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="bg-slate-900 border-white/10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en-US">English (US)</SelectItem>
                <SelectItem value="en-GB">English (UK)</SelectItem>
                <SelectItem value="hi-IN">Hindi</SelectItem>
                <SelectItem value="ta-IN">Tamil</SelectItem>
                <SelectItem value="te-IN">Telugu</SelectItem>
                <SelectItem value="kn-IN">Kannada</SelectItem>
                <SelectItem value="mr-IN">Marathi</SelectItem>
                <SelectItem value="es-ES">Spanish</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Conversation Display */}
          <Card className="bg-slate-900/50 border-white/10 h-64 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
                <div className="text-center">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>Click a command or type a custom message to hear the AI speak</p>
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "p-3 rounded-lg text-sm transition-all",
                      msg.isAI
                        ? "bg-primary/20 border border-primary/30 text-primary ml-4"
                        : "bg-white/5 border border-white/10 text-white mr-4"
                    )}
                  >
                    <div className="text-xs font-tech opacity-70 mb-1">
                      {msg.isAI ? "🤖 AI SYSTEM" : "👤 YOU"}
                    </div>
                    <p>{msg.text}</p>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </>
            )}
          </Card>

          {/* Quick Commands */}
          <div className="space-y-2">
            <label className="text-sm font-tech text-white">Quick Commands</label>
            <div className="grid grid-cols-2 gap-2">
              <Button
                onClick={handleGreeting}
                disabled={isSpeaking}
                variant="outline"
                className="border-white/20 hover:bg-white/5 text-white"
              >
                <Volume2 className="w-4 h-4 mr-2" />
                Greeting
              </Button>
              <Button
                onClick={handleSystemStatus}
                disabled={isSpeaking}
                variant="outline"
                className="border-white/20 hover:bg-white/5 text-white"
              >
                <Volume2 className="w-4 h-4 mr-2" />
                System Status
              </Button>
              <Button
                onClick={handleRandomMessage}
                disabled={isSpeaking}
                variant="outline"
                className="border-white/20 hover:bg-white/5 text-white"
              >
                <Volume2 className="w-4 h-4 mr-2" />
                Random Message
              </Button>
              <Button
                onClick={stopSpeaking}
                disabled={!isSpeaking}
                variant="outline"
                className="border-destructive/30 hover:bg-destructive/10 text-destructive"
              >
                <Square className="w-4 h-4 mr-2" />
                Stop Speaking
              </Button>
            </div>
          </div>

          {/* Custom Message Input */}
          <div className="space-y-2">
            <label className="text-sm font-tech text-white">Custom Message</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleCustomMessage()}
                placeholder="Type a message for AI to speak..."
                className="flex-1 px-3 py-2 bg-slate-900 border border-white/10 rounded-md text-white text-sm placeholder-muted-foreground focus:outline-none focus:border-primary/50"
              />
              <Button
                onClick={handleCustomMessage}
                disabled={!inputMessage.trim() || isSpeaking}
                className="bg-primary text-black hover:bg-primary/90"
              >
                <Play className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Speaking Indicator */}
          {isSpeaking && (
            <div className="p-3 bg-primary/10 border border-primary/30 rounded-lg flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-1 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-1 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-1 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
              <span className="text-sm text-primary font-tech">AI SPEAKING...</span>
            </div>
          )}

          {/* Info Box */}
          <Card className="bg-slate-900/50 border-white/10 p-3">
            <p className="text-xs text-muted-foreground font-tech">
              ℹ️ Uses browser Web Speech API for text-to-speech synthesis. Voice synthesis works offline. Multiple
              languages supported.
            </p>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
