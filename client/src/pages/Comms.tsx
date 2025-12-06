import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Wifi, Signal, MessageSquare, Users, Radio, Share2, Globe } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { generateOrGetImage, generatePlaceholderSVG } from '@/lib/image';

interface Message {
  id: string;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
}

interface Node {
  id: string;
  name: string;
  distance: string;
  signal: number;
  role: "RESCUER" | "DRONE" | "RELAY";
  status: "ONLINE" | "WEAK" | "OFFLINE";
}

export function Comms() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", sender: "CMD-Alpha", text: "Grid 4B sector scan complete. Negative on thermal.", time: "10:42", isMe: false },
    { id: "2", sender: "Unit-7", text: "Copy. Moving to 4C. Soil instability detected.", time: "10:43", isMe: false },
    { id: "3", sender: "Me", text: "Deploying drone swarm for aerial relay.", time: "10:44", isMe: true },
  ]);
  const [input, setInput] = useState("");
  const [commsImage, setCommsImage] = useState<string>(generatePlaceholderSVG(1200, 300));

  useEffect(() => {
    const loadImage = async () => {
      const image = await generateOrGetImage("Mesh network communication and drone relay systems for disaster coordination");
      setCommsImage(image);
    };
    loadImage();
  }, []);



  const [nodes, setNodes] = useState<Node[]>([
    { id: "N1", name: "Alpha-1 (Leader)", distance: "0.4km", signal: 92, role: "RESCUER", status: "ONLINE" },
    { id: "N2", name: "Bravo-Drone", distance: "1.2km", signal: 85, role: "DRONE", status: "ONLINE" },
    { id: "N3", name: "Relay-X4", distance: "2.1km", signal: 45, role: "RELAY", status: "WEAK" },
    { id: "N4", name: "Charlie-Team", distance: "3.5km", signal: 12, role: "RESCUER", status: "OFFLINE" },
    { id: "N5", name: "Delta-Scout", distance: "0.8km", signal: 78, role: "RESCUER", status: "ONLINE" },
  ]);

  // Simulate live signal fluctuations
  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, {
      id: Date.now().toString(),
      sender: "Me",
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    }]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Sidebar />
      <Header />
      
      <main className="pl-20 pt-16 min-h-screen p-6">
        <div className="max-w-[1600px] mx-auto h-[calc(100vh-100px)] flex flex-col gap-6">
          
          <div className="flex items-center justify-between shrink-0">
            <div>
              <h1 className="text-3xl font-display font-bold text-white mb-2">
                LIVE <span className="text-primary text-glow">COMMS</span>
              </h1>
              <p className="text-muted-foreground">
                P2P Off-Grid Mesh Network Status & Tactical Chat
              </p>
            </div>
            <div className="flex gap-4">
               <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-lg">
                 <Share2 className="w-4 h-4 text-green-500 animate-pulse" />
                 <span className="font-tech text-green-500">MESH ACTIVE</span>
               </div>
               <div className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                 <Globe className="w-4 h-4 text-blue-500" />
                 <span className="font-tech text-blue-500">NODES: {nodes.filter(n => n.status !== "OFFLINE").length}/{nodes.length}</span>
               </div>
            </div>
          </div>

          {/* Hero Section with Image */}
          <Card className="bg-black/60 border-white/10 overflow-hidden group hover:border-primary/30 transition-colors shrink-0">
            <div className="relative h-64 overflow-hidden">
              {commsImage && (
                <img 
                  src={commsImage} 
                  alt="Mesh Network Communications" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent flex items-end">
                <div className="p-6 w-full">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge className="bg-green-500/20 text-green-300 border border-green-500/50">Mesh Network</Badge>
                    <Badge className="bg-blue-500/20 text-blue-300 border border-blue-500/50">P2P Comms</Badge>
                    <Badge className="bg-purple-500/20 text-purple-300 border border-purple-500/50">Drone Relay</Badge>
                  </div>
                  <h2 className="text-xl font-bold text-white">Off-Grid Communications</h2>
                  <p className="text-sm text-gray-300 mt-1">Maintain real-time coordination through resilient mesh networking</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 overflow-hidden">
            
            {/* Mesh Network Visualizer (Mock List for now) */}
            <Card className="lg:col-span-4 bg-black/60 border-white/10 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-white/10 bg-white/5">
                <h3 className="font-display text-white flex items-center gap-2">
                  <Wifi className="w-4 h-4 text-primary" />
                  ACTIVE NODES
                </h3>
              </div>
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-3">
                  {nodes.map(node => (
                    <div key={node.id} className="p-3 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${node.status === 'ONLINE' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : node.status === 'WEAK' ? 'bg-yellow-500' : 'bg-red-500'}`} />
                          <span className="font-bold text-white text-sm">{node.name}</span>
                        </div>
                        <Badge variant="outline" className="text-[10px] font-mono border-white/20 text-muted-foreground">
                          {node.role}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 text-xs font-tech text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Signal className="w-3 h-3" />
                          <span className={node.signal > 80 ? "text-green-400" : node.signal > 40 ? "text-yellow-400" : "text-red-400"}>
                            {node.signal}% SIG
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Radio className="w-3 h-3" />
                          <span>{node.distance}</span>
                        </div>
                      </div>
                      
                      {/* Signal Bar */}
                      <div className="w-full h-1 bg-white/10 rounded-full mt-3 overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-1000 ${node.status === 'ONLINE' ? 'bg-primary' : node.status === 'WEAK' ? 'bg-yellow-500' : 'bg-red-900'}`} 
                          style={{ width: `${node.signal}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </Card>

            {/* Chat Interface */}
            <Card className="lg:col-span-8 bg-black/60 border-white/10 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                <h3 className="font-display text-white flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  TACTICAL CHANNEL (ENCRYPTED)
                </h3>
                <Badge variant="outline" className="bg-primary/5 border-primary/20 text-primary font-mono text-xs">
                  AES-256
                </Badge>
              </div>
              
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] rounded-lg p-3 ${msg.isMe ? 'bg-primary/20 border border-primary/30 text-white' : 'bg-white/10 border border-white/10 text-gray-200'}`}>
                        <div className="flex justify-between items-baseline gap-4 mb-1">
                          <span className={`text-xs font-bold font-tech ${msg.isMe ? 'text-primary' : 'text-yellow-500'}`}>
                            {msg.sender}
                          </span>
                          <span className="text-[10px] text-white/40 font-mono">{msg.time}</span>
                        </div>
                        <p className="text-sm leading-relaxed">{msg.text}</p>
                      </div>
                    </div>
                  ))}
                  <div ref={scrollRef} />
                </div>
              </ScrollArea>

              <div className="p-4 border-t border-white/10 bg-black/40">
                <div className="flex gap-2">
                  <Input 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type secure message..."
                    className="bg-white/5 border-white/10 text-white focus-visible:ring-primary/50"
                  />
                  <Button onClick={handleSend} className="bg-primary text-black hover:bg-primary/90 font-bold">
                    SEND
                  </Button>
                </div>
              </div>
            </Card>

          </div>
        </div>
      </main>
    </div>
  );
}
