import { Link, useLocation } from "wouter";
import { Home, Map as MapIcon, Radio, Activity, Settings, ShieldAlert, Radar, Speaker } from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "Dashboard", path: "/" },
    { icon: Radar, label: "Simulation", path: "/simulation" },
    { icon: MapIcon, label: "Hazard Map", path: "/map" },
    { icon: Radio, label: "Live Comms", path: "/comms" },
    { icon: Activity, label: "Bio-Sensors", path: "/sensors" },
    { icon: ShieldAlert, label: "Alerts", path: "/alerts" },
    { icon: Speaker, label: "AI Voice", path: "/voice" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 bg-black/80 backdrop-blur-lg border-r border-white/10 flex flex-col items-center py-6 z-50">
      <div className="mb-8">
        <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)]">
          <div className="w-6 h-6 bg-primary rounded-full animate-pulse" />
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-6 w-full px-2">
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <a
                className={cn(
                  "flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 group relative",
                  isActive 
                    ? "bg-primary/10 text-primary border border-primary/30" 
                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                )}
                data-testid={`nav-${item.label.toLowerCase().replace(" ", "-")}`}
              >
                <item.icon className={cn("w-6 h-6 mb-1", isActive && "drop-shadow-[0_0_5px_rgba(0,240,255,0.5)]")} />
                <span className="text-[10px] font-tech tracking-wider opacity-0 group-hover:opacity-100 absolute left-14 bg-black/90 border border-white/10 px-2 py-1 rounded whitespace-nowrap backdrop-blur-md transition-opacity z-50">
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute inset-0 border border-primary/20 rounded-xl animate-pulse" />
                )}
              </a>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col items-center gap-4 text-xs text-muted-foreground font-tech">
        <div className="writing-mode-vertical transform rotate-180 tracking-widest opacity-50">
          V.2.0.4
        </div>
      </div>
    </aside>
  );
}
