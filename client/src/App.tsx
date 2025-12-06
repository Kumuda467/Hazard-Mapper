import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Home } from "@/pages/Home";
import { Simulation } from "@/pages/Simulation";
import { Comms } from "@/pages/Comms";
import { Sensors } from "@/pages/Sensors";
import { Alerts } from "@/pages/Alerts";
import { MapPage } from "@/pages/MapPage";
import { Settings } from "@/pages/Settings";
import { Voice } from "@/pages/Voice";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/simulation" component={Simulation} />
      <Route path="/map" component={MapPage} />
      <Route path="/comms" component={Comms} />
      <Route path="/sensors" component={Sensors} />
      <Route path="/alerts" component={Alerts} />
      <Route path="/voice" component={Voice} />
      <Route path="/settings" component={Settings} />
      <Route component={NotFound} />
    </Switch>
  );
}


function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
