import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings as SettingsIcon, Save, RotateCcw, Volume2, Wifi, Eye, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

export function Settings() {
  const [settings, setSettings] = useState({
    notificationsEnabled: true,
    soundEnabled: true,
    volume: 70,
    theme: "dark",
    autoUpdate: true,
    meshNetworking: true,
    dataCollection: false,
    gpsAccuracy: "high",
  });

  const [saved, setSaved] = useState(false);

  const handleToggle = (key: string, value: boolean) => {
    setSettings({ ...settings, [key]: value });
    setSaved(false);
  };

  const handleSlider = (key: string, value: number[]) => {
    setSettings({ ...settings, [key]: value[0] });
    setSaved(false);
  };

  const handleSelect = (key: string, value: string) => {
    setSettings({ ...settings, [key]: value });
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem("hazard-mapper-settings", JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleReset = () => {
    setSettings({
      notificationsEnabled: true,
      soundEnabled: true,
      volume: 70,
      theme: "dark",
      autoUpdate: true,
      meshNetworking: true,
      dataCollection: false,
      gpsAccuracy: "high",
    });
  };

  return (
    <div className="flex h-screen bg-black">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-20">
        <Header />
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-4xl mx-auto">
            {/* Page Header */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-2">
                <SettingsIcon className="w-8 h-8 text-primary" />
                <h1 className="text-3xl font-bold text-white font-tech">SYSTEM SETTINGS</h1>
              </div>
              <p className="text-sm text-muted-foreground font-tech">Configure your Hazard Mapper preferences</p>
            </div>

            {/* Settings Sections */}
            <div className="space-y-6">
              {/* Notifications */}
              <Card className="bg-slate-900/50 border-white/10 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-white">Notifications</h2>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm text-muted-foreground">Enable Notifications</Label>
                    <Switch
                      checked={settings.notificationsEnabled}
                      onCheckedChange={(value) => handleToggle("notificationsEnabled", value)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label className="text-sm text-muted-foreground">Enable Sound</Label>
                    <Switch
                      checked={settings.soundEnabled}
                      onCheckedChange={(value) => handleToggle("soundEnabled", value)}
                    />
                  </div>
                  {settings.soundEnabled && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Volume2 className="w-4 h-4 text-primary" />
                        <Label className="text-sm text-muted-foreground">Volume</Label>
                        <span className="text-sm font-mono text-primary ml-auto">{settings.volume}%</span>
                      </div>
                      <Slider
                        value={[settings.volume]}
                        onValueChange={(value) => handleSlider("volume", value)}
                        min={0}
                        max={100}
                        step={5}
                      />
                    </div>
                  )}
                </div>
              </Card>

              {/* Network Settings */}
              <Card className="bg-slate-900/50 border-white/10 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Wifi className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-white">Network</h2>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm text-muted-foreground">Mesh Networking</Label>
                    <Switch
                      checked={settings.meshNetworking}
                      onCheckedChange={(value) => handleToggle("meshNetworking", value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">GPS Accuracy</Label>
                    <Select value={settings.gpsAccuracy} onValueChange={(value) => handleSelect("gpsAccuracy", value)}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low (Faster)</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High (More Accurate)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </Card>

              {/* Display Settings */}
              <Card className="bg-slate-900/50 border-white/10 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Eye className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-white">Display</h2>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm text-muted-foreground">Theme</Label>
                    <Select value={settings.theme} onValueChange={(value) => handleSelect("theme", value)}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="auto">Auto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </Card>

              {/* System Settings */}
              <Card className="bg-slate-900/50 border-white/10 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <SettingsIcon className="w-5 h-5 text-primary" />
                    <h2 className="text-lg font-semibold text-white">System</h2>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm text-muted-foreground">Auto Update</Label>
                    <Switch
                      checked={settings.autoUpdate}
                      onCheckedChange={(value) => handleToggle("autoUpdate", value)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label className="text-sm text-muted-foreground">Allow Data Collection</Label>
                    <Switch
                      checked={settings.dataCollection}
                      onCheckedChange={(value) => handleToggle("dataCollection", value)}
                    />
                  </div>
                </div>
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-4 justify-end pt-4">
                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="border-white/20 hover:bg-white/5"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset Defaults
                </Button>
                <Button
                  onClick={handleSave}
                  className={cn(
                    "bg-primary text-black hover:bg-primary/90 font-tech",
                    saved && "bg-green-500 hover:bg-green-500"
                  )}
                >
                  <Save className="w-4 h-4 mr-2" />
                  {saved ? "Saved!" : "Save Settings"}
                </Button>
              </div>

              {/* Info Box */}
              <Card className="bg-slate-900/50 border-primary/20 p-4">
                <p className="text-xs text-muted-foreground font-tech">
                  ℹ️ Settings are stored locally on your device. Changes take effect immediately.
                </p>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
