import { useState, useRef } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Volume2, Mic, Play, Square, MessageCircle, Languages, Speaker, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const VOICE_SCRIPTS = {
  en: {
    greeting: "Welcome to LifeTrace Plus. Passive hazard detection system operational.",
    status: "All systems nominal. Hazard detection active. Mesh network connected. Ready for deployment.",
    hazard_alert: "Alert. Hazard zone detected. Recommend immediate evasion protocols.",
    survivor_detection: "Positive detection confirmed. Survivor located. Dispatching assistance.",
    livestock_found: "Livestock detected. Vital signs stable. Coordinates transmitted to command.",
    deployment: "Hazard mapper deployed successfully. Beginning scan sequence.",
    offline_mode: "Operating in offline mode. Local inference active. Evidence queued for sync.",
    connection_restored: "Network connection restored. Uploading queued evidence bundles.",
  },
  hi: {
    greeting: "जीवन ट्रेस प्लस में आपका स्वागत है। निष्क्रिय खतरे का पता लगाने की प्रणाली चालू है।",
    status: "सभी प्रणालियां सामान्य हैं। खतरे का पता लगाना सक्रिय है। मेश नेटवर्क जुड़ा हुआ है। तैनाती के लिए तैयार।",
    hazard_alert: "चेतावनी। खतरे का क्षेत्र पाया गया। तुरंत बचाव प्रोटोकॉल की सिफारिश की जाती है।",
    survivor_detection: "सकारात्मक पता चला। बचाव कर्ता का पता लगाया गया। सहायता भेजी जा रही है।",
    livestock_found: "पशुधन पाया गया। महत्वपूर्ण संकेत स्थिर हैं। निर्देशांक कमान को भेजे गए।",
    deployment: "हजर्ड मैपर सफलतापूर्वक तैनात किया गया। स्कैन क्रम शुरू हो रहा है।",
    offline_mode: "ऑफलाइन मोड में काम कर रहा है। स्थानीय अनुमान सक्रिय है। सिंक के लिए सबूत कतार में है।",
    connection_restored: "नेटवर्क कनेक्शन बहाल किया गया। कतार में आए सबूतों को अपलोड कर रहे हैं।",
  },
  ta: {
    greeting: "LifeTrace Plus-க்கு வரவேற்கிறோம். செயலற்ற ஆபத்து கண்டறிதல் அமைப்பு இயக்க நிலையில் உள்ளது.",
    status: "அனைத்து அமைப்புகளும் சாதாரணமாக உள்ளன. ஆபத்து கண்டறிதல் சक்रியமாக உள்ளது. மெஷ் நெட்வொர்க் இணைக்கப்பட்டுள்ளது. நிலைநிறுத்தனுக்கு தயாரம்.",
    hazard_alert: "எச்சரிக்கை. ஆபத்து மண்டலம் கண்டறியப்பட்டது. உடனடி தப்பிப்பு நெறிமுறைகள் பரிந்துரைக்கப்படுகின்றன.",
    survivor_detection: "ஐயமில்லாத கண்டறிதல் உறுதிப்படுத்தப்பட்டது. உயிர் பிழைத்தவர் கண்டறியப்பட்டுள்ளார். உதவி அனுப்பப்படுகிறது.",
    livestock_found: "கால்நடை கண்டறியப்பட்டது. உயிர்ப்புண்ணங்களின் நிலை நிலையாக உள்ளது. ஆணைய நிலைகளுக்கு ஆயத சமன்வயங்கள் அனுப்பப்பட்டுள்ளன.",
    deployment: "ஆபத்து வரைபடம் வெற்றிகரமாக நிலைநிறுத்தப்பட்டது. நிலை வரிசை தொடங்க வேண்டிய நிலையில் உள்ளது.",
    offline_mode: "ஆஃப்லைன் பயன்முறையில் இயக்க நிலையில் உள்ளது. உள்ளூர் அனுமானம் சக்రியமாக உள்ளது. ஒத்திசைவுக்கான சாக்ஷ்யம் வரிசையில் உள்ளது.",
    connection_restored: "நெட்வொர்க் இணைப்பு மீட்டெடுக்கப்பட்டுள்ளது. வரிசையில் உள்ள சாக்ஷ்য மூட்டைகளை பதிவேற்றுகிறது.",
  },
};

type Language = "en" | "hi" | "ta";
type ScriptKey = keyof typeof VOICE_SCRIPTS.en;

export function Voice() {
  const [language, setLanguage] = useState<Language>("en");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentScript, setCurrentScript] = useState<ScriptKey | null>(null);
  const synth = useRef(typeof window !== "undefined" ? window.speechSynthesis : null);

  const languageNames = {
    en: "English",
    hi: "हिन्दी (Hindi)",
    ta: "தமிழ் (Tamil)",
  };

  const languageMap = {
    en: "en-US",
    hi: "hi-IN",
    ta: "ta-IN",
  };

  const speak = (scriptKey: ScriptKey) => {
    if (!synth.current) {
      console.error("Speech synthesis not available");
      return;
    }

    synth.current.cancel();
    const text = VOICE_SCRIPTS[language][scriptKey];

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = languageMap[language];
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    
    // Get available voices and select one
    const voices = synth.current.getVoices();
    if (voices.length > 0) {
      const voice = voices.find(v => v.lang.startsWith(language)) || voices[0];
      utterance.voice = voice;
    }

    setIsSpeaking(true);
    setCurrentScript(scriptKey);

    utterance.onstart = () => {
      console.log("Speech started for:", scriptKey);
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      console.log("Speech ended for:", scriptKey);
      setIsSpeaking(false);
      setCurrentScript(null);
    };

    utterance.onerror = (event) => {
      console.error("Speech error:", event.error);
      setIsSpeaking(false);
      setCurrentScript(null);
    };

    console.log("Speaking:", text);
    synth.current.speak(utterance);
  };

  const stop = () => {
    if (synth.current) {
      synth.current.cancel();
      setIsSpeaking(false);
      setCurrentScript(null);
    }
  };

  const scripts: { key: ScriptKey; label: string; icon: any; color: string }[] = [
    { key: "greeting", label: "System Greeting", icon: MessageCircle, color: "text-blue-400" },
    { key: "status", label: "System Status", icon: Zap, color: "text-green-400" },
    { key: "hazard_alert", label: "Hazard Alert", icon: "🚨", color: "text-red-400" },
    { key: "survivor_detection", label: "Survivor Detected", icon: "👤", color: "text-yellow-400" },
    { key: "livestock_found", label: "Livestock Found", icon: "🐄", color: "text-orange-400" },
    { key: "deployment", label: "Deployment Status", icon: "🚀", color: "text-purple-400" },
    { key: "offline_mode", label: "Offline Mode", icon: "📡", color: "text-gray-400" },
    { key: "connection_restored", label: "Connection Restored", icon: "🌐", color: "text-cyan-400" },
  ];

  return (
    <div className="flex h-screen bg-black">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-20">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-6xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <Speaker className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold text-white font-tech">AI VOICE SYNTHESIS</h1>
              </div>
              <p className="text-sm text-muted-foreground font-tech">Hear the LifeTrace+ AI communicate in multiple languages</p>
            </div>

            {/* Language Selector */}
            <Card className="bg-slate-900/50 border-white/10 p-6 mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Languages className="w-5 h-5 text-primary" />
                  <label className="text-sm font-tech text-white">Select Voice Language</label>
                </div>
                <Select value={language} onValueChange={(value) => setLanguage(value as Language)}>
                  <SelectTrigger className="w-64 bg-slate-800 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">🇺🇸 English</SelectItem>
                    <SelectItem value="hi">🇮🇳 हिन्दी (Hindi)</SelectItem>
                    <SelectItem value="ta">🇮🇳 தமிழ் (Tamil)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </Card>

            {/* Voice Scripts Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {scripts.map((script) => (
                <Card
                  key={script.key}
                  className={cn(
                    "bg-slate-900/50 border-white/10 p-4 cursor-pointer transition-all hover:border-primary/50",
                    currentScript === script.key && "border-primary/50 bg-primary/10"
                  )}
                  onClick={() => !isSpeaking && speak(script.key)}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="text-2xl">{typeof script.icon === "string" ? script.icon : <script.icon className="w-5 h-5" />}</div>
                      {currentScript === script.key && isSpeaking && (
                        <Badge className="bg-primary text-black animate-pulse">Speaking</Badge>
                      )}
                    </div>
                    <h3 className="text-sm font-tech text-white">{script.label}</h3>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        speak(script.key);
                      }}
                      disabled={isSpeaking && currentScript !== script.key}
                      size="sm"
                      className="w-full bg-primary text-black hover:bg-primary/90"
                    >
                      <Volume2 className="w-3 h-3 mr-1" />
                      Play
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Current Speaking Text Display */}
            {currentScript && (
              <Card className="bg-slate-900/50 border-primary/30 p-6 mb-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-1.5 h-4 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <div className="w-1.5 h-4 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <div className="w-1.5 h-4 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                    <span className="text-sm font-tech text-primary">NOW SPEAKING</span>
                  </div>
                  <p className="text-white">{VOICE_SCRIPTS[language][currentScript]}</p>
                  <Button onClick={stop} variant="outline" className="border-red-500/30 text-red-400 hover:bg-red-500/10 w-full">
                    <Square className="w-4 h-4 mr-2" />
                    Stop
                  </Button>
                </div>
              </Card>
            )}

            {/* Control Panel */}
            <Card className="bg-slate-900/50 border-white/10 p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-tech text-white mb-2">Master Controls</h3>
                    <p className="text-xs text-muted-foreground">Manage voice playback</p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => !isSpeaking && speak("greeting")}
                      disabled={isSpeaking}
                      className="bg-primary text-black hover:bg-primary/90"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Play Random
                    </Button>
                    {isSpeaking && (
                      <Button onClick={stop} variant="outline" className="border-destructive/30 text-destructive hover:bg-destructive/10">
                        <Square className="w-4 h-4 mr-2" />
                        Stop All
                      </Button>
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="bg-slate-800/50 border border-white/5 rounded-lg p-4">
                  <ul className="space-y-2 text-xs text-muted-foreground font-tech">
                    <li>✓ Uses Web Speech API for offline voice synthesis</li>
                    <li>✓ Multiple language support: English, Hindi, Tamil</li>
                    <li>✓ Works completely offline - no internet required</li>
                    <li>✓ Natural speaking rate optimized for emergency communications</li>
                    <li>✓ Real-time transcription display for accessibility</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
