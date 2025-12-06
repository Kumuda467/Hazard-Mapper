import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { HazardMap } from "@/components/map/HazardMap";

export function MapPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Sidebar />
      <Header />
      <main className="pl-20 pt-16 h-screen">
        <HazardMap />
      </main>
    </div>
  );
}
