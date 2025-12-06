import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Layers, User, Anchor, RefreshCw, CloudUpload } from "lucide-react"; 
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

// Fix for default marker icons in React Leaflet
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom Hook to resize map on container change
function MapResize() {
  const map = useMap();
  useEffect(() => {
    map.invalidateSize();
  }, [map]);
  return null;
}

export function HazardMap() {
  const [isClient, setIsClient] = useState(false);
  const { toast } = useToast();
  const [isSyncing, setIsSyncing] = useState(false);
  const [layers, setLayers] = useState({
    flood: true,
    landslide: true,
    human: true,
    livestock: true
  });

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      toast({
        title: "Sync Complete",
        description: "14 new evidence bundles uploaded to secure cloud.",
        className: "bg-primary/10 border-primary text-primary"
      });
    }, 2000);
  };

  if (!isClient) return <div className="w-full h-full bg-black/90 animate-pulse" />;

  const center = { lat: 20.5937, lng: 78.9629 }; // India Center
  const zoom = 5;

  const toggleLayer = (key: keyof typeof layers) => {
    setLayers(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="w-full h-full relative rounded-xl overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(0,240,255,0.1)] group">
      
      {/* Micro-Location Grid Overlay */}
      <div className="absolute inset-0 z-[300] pointer-events-none gis-grid opacity-30" />

      <MapContainer 
        center={[center.lat, center.lng]} 
        zoom={zoom} 
        style={{ height: "100%", width: "100%", background: "#050505" }}
        className="z-0"
      >
        <MapResize />
        {/* Dark Matter Tiles for Cyberpunk look */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Mock Hazard Zones */}
        {layers.flood && (
          <Circle 
            center={[13.0827, 80.2707]} // Chennai
            pathOptions={{ fillColor: 'blue', color: 'cyan', weight: 1, fillOpacity: 0.4 }}
            radius={50000}
          >
            <Popup className="font-tech">
              <div className="p-2 bg-black text-white border border-cyan-500 rounded">
                <h3 className="font-bold text-cyan-400">FLOOD RISK: HIGH</h3>
                <p className="text-xs mt-1">Water Level: +2.4m</p>
                <p className="text-xs">Pop. at Risk: 1.2M</p>
              </div>
            </Popup>
          </Circle>
        )}

        {layers.landslide && (
          <Circle 
            center={[11.0168, 76.9558]} // Coimbatore (Landslide mock)
            pathOptions={{ fillColor: 'red', color: 'orange', weight: 1, fillOpacity: 0.4 }}
            radius={30000}
          >
            <Popup className="font-tech">
              <div className="p-2 bg-black text-white border border-red-500 rounded">
                <h3 className="font-bold text-red-400">LANDSLIDE ZONE</h3>
                <p className="text-xs mt-1">Soil Instability: CRITICAL</p>
                <p className="text-xs">Micro-vibrations detected</p>
              </div>
            </Popup>
          </Circle>
        )}
        
        {/* Markers would ideally be custom icons */}
        {layers.human && (
          <Marker position={[28.7041, 77.1025]}>
             <Popup>
              <div className="bg-black text-white p-1">
                <h4 className="font-bold text-primary">Human Survivor</h4>
                <p className="text-xs">Pulse: Strong</p>
              </div>
            </Popup>
          </Marker>
        )}

      </MapContainer>

      {/* Overlay UI */}
      <div className="absolute top-4 right-4 z-[400] bg-black/80 backdrop-blur px-4 py-3 rounded-lg border border-white/10 w-48">
        <div className="flex items-center gap-2 text-xs font-tech text-white mb-3 uppercase tracking-wider border-b border-white/10 pb-2">
          <Layers className="w-3 h-3" />
          Layer Control
        </div>
        <div className="flex flex-col gap-2">
          <button 
            onClick={() => toggleLayer('flood')}
            className={`flex items-center gap-2 text-xs p-1 rounded transition-colors ${layers.flood ? 'text-cyan-400 bg-cyan-950/30' : 'text-muted-foreground hover:text-white'}`}
          >
            <div className={`w-3 h-3 border rounded-sm ${layers.flood ? 'bg-cyan-500/50 border-cyan-500' : 'border-muted-foreground'}`} />
            Flood Risk Raster
          </button>
          
          <button 
             onClick={() => toggleLayer('landslide')}
             className={`flex items-center gap-2 text-xs p-1 rounded transition-colors ${layers.landslide ? 'text-red-400 bg-red-950/30' : 'text-muted-foreground hover:text-white'}`}
          >
            <div className={`w-3 h-3 border rounded-sm ${layers.landslide ? 'bg-red-500/50 border-red-500' : 'border-muted-foreground'}`} />
            Landslide Susceptibility
          </button>
          
          <button 
             onClick={() => toggleLayer('human')}
             className={`flex items-center gap-2 text-xs p-1 rounded transition-colors ${layers.human ? 'text-green-400 bg-green-950/30' : 'text-muted-foreground hover:text-white'}`}
          >
            <div className={`w-3 h-3 border rounded-sm ${layers.human ? 'bg-green-500/50 border-green-500' : 'border-muted-foreground'}`} />
            Human Bio-Signatures
          </button>

          <button 
             onClick={() => toggleLayer('livestock')}
             className={`flex items-center gap-2 text-xs p-1 rounded transition-colors ${layers.livestock ? 'text-yellow-400 bg-yellow-950/30' : 'text-muted-foreground hover:text-white'}`}
          >
            <div className={`w-3 h-3 border rounded-sm ${layers.livestock ? 'bg-yellow-500/50 border-yellow-500' : 'border-muted-foreground'}`} />
            Livestock (Bovine)
          </button>
        </div>
      </div>
      
      {/* Bottom Left Scale/Info */}
      <div className="absolute bottom-4 left-4 z-[400] pointer-events-none flex flex-col gap-2">
        <div className="bg-black/60 backdrop-blur px-2 py-1 rounded text-[10px] font-mono text-primary/70 border border-primary/20 w-fit">
          LAT: 20.5937 | LNG: 78.9629 | Z: 5
        </div>
        <div className="bg-black/60 backdrop-blur px-2 py-1 rounded text-[10px] font-mono text-muted-foreground border border-white/10 w-fit flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          TILE_CACHE: ACTIVE
        </div>
      </div>

      {/* Sync Button */}
      <div className="absolute top-4 left-4 z-[400]">
         <Button 
           size="sm" 
           className={`font-tech border border-primary/30 transition-all ${isSyncing ? "bg-primary/20 text-primary" : "bg-black/80 text-white hover:bg-primary/10 hover:text-primary"}`}
           onClick={handleSync}
           disabled={isSyncing}
         >
           {isSyncing ? (
             <>
               <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> SYNCING...
             </>
           ) : (
             <>
               <CloudUpload className="w-4 h-4 mr-2" /> SYNC TO CLOUD
             </>
           )}
         </Button>
      </div>
    </div>
  );
}
