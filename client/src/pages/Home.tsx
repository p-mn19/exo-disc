import { useEffect, useState } from "react";
import { Planetarium } from "@/components/planetarium/Planetarium";
import { LocationControls } from "@/components/controls/LocationControls";
import { TimeControls } from "@/components/controls/TimeControls";
import { SettingsControls } from "@/components/controls/SettingsControls";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { useAppStore } from "@/store/use-app-store";

export function Home() {
  const [loading, setLoading] = useState(true);
  const nightMode = useAppStore((state) => state.settings.nightMode);

  useEffect(() => {
    // Simulate initial loading sequence for aesthetic purposes
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`relative w-full h-screen overflow-hidden ${nightMode ? 'night-mode-active' : ''}`}>
      {loading && <LoadingScreen />}
      
      {/* 3D Canvas Layer */}
      <Planetarium />

      {/* UI Overlay Layer */}
      <div className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <div className="pointer-events-auto">
          <LocationControls />
          <SettingsControls />
          <TimeControls />
        </div>
        
        {/* Reticle / Crosshair */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 opacity-30 pointer-events-none">
          <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white -translate-x-1/2" />
          <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-white -translate-y-1/2" />
          <div className="absolute inset-0 border border-white rounded-full" />
        </div>
      </div>
    </div>
  );
}
