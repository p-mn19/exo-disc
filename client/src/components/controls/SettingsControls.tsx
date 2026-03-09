import { 
  Settings2, Moon, Compass, Map as MapIcon, 
  Orbit, EyeOff, Eye
} from "lucide-react";
import { useAppStore } from "@/store/use-app-store";

export function SettingsControls() {
  const { settings, toggleSetting } = useAppStore();

  const toggleButtons = [
    {
      id: 'showPlanets' as const,
      label: 'Planets',
      icon: Orbit,
      active: settings.showPlanets
    },
    {
      id: 'showLabels' as const,
      label: 'Labels',
      icon: settings.showLabels ? Eye : EyeOff,
      active: settings.showLabels
    },
    {
      id: 'arMode' as const,
      label: 'Compass AR',
      icon: Compass,
      active: settings.arMode
    },
    {
      id: 'nightMode' as const,
      label: 'Night Mode',
      icon: Moon,
      active: settings.nightMode
    }
  ];

  return (
    <div className="absolute top-8 right-8 glass-panel rounded-2xl p-2 flex flex-col gap-2">
      {toggleButtons.map((btn) => {
        const Icon = btn.icon;
        return (
          <button
            key={btn.id}
            onClick={() => toggleSetting(btn.id)}
            className={`
              w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 relative group
              ${btn.active 
                ? 'bg-primary/20 text-primary border border-primary/30 shadow-[0_0_15px_rgba(59,130,246,0.5)]' 
                : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-transparent'}
            `}
            title={btn.label}
          >
            <Icon className="w-6 h-6" />
            
            {/* Tooltip */}
            <div className="absolute right-full mr-4 bg-black/80 backdrop-blur border border-white/10 text-white text-xs px-3 py-1.5 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap">
              {btn.label}
            </div>
          </button>
        );
      })}
    </div>
  );
}
