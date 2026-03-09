import { Play, Pause, FastForward, Rewind, RotateCcw } from "lucide-react";
import { useAppStore } from "@/store/use-app-store";
import { format } from "date-fns";

export function TimeControls() {
  const { time, isPlaying, timeSpeed, setPlaying, setTimeSpeed, setTime } = useAppStore();

  const handleSpeedChange = (delta: number) => {
    if (timeSpeed === 0 && delta > 0) setTimeSpeed(1);
    else if (timeSpeed === 1 && delta > 0) setTimeSpeed(60); // 1 min/sec
    else if (timeSpeed === 60 && delta > 0) setTimeSpeed(3600); // 1 hr/sec
    else if (timeSpeed === 3600 && delta > 0) setTimeSpeed(86400); // 1 day/sec
    else if (timeSpeed === 86400 && delta < 0) setTimeSpeed(3600);
    else if (timeSpeed === 3600 && delta < 0) setTimeSpeed(60);
    else if (timeSpeed === 60 && delta < 0) setTimeSpeed(1);
    else if (timeSpeed === 1 && delta < 0) setTimeSpeed(-60);
    else if (timeSpeed === -60 && delta < 0) setTimeSpeed(-3600);
  };

  const speedDisplay = timeSpeed >= 3600 
    ? `${timeSpeed/3600}hr/s` 
    : timeSpeed >= 60 
      ? `${timeSpeed/60}m/s` 
      : `${timeSpeed}x`;

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 glass-panel rounded-2xl p-4 flex flex-col items-center gap-3">
      <div className="text-primary-foreground font-mono text-lg font-light tracking-widest">
        {format(time, "yyyy-MM-dd HH:mm:ss")}
      </div>
      
      <div className="flex items-center gap-4">
        <button 
          onClick={() => handleSpeedChange(-1)}
          className="p-3 glass-button rounded-full"
          title="Slower"
        >
          <Rewind className="w-5 h-5" />
        </button>
        
        <button 
          onClick={() => setPlaying(!isPlaying)}
          className="p-4 bg-primary text-primary-foreground hover:bg-primary/80 rounded-full shadow-lg shadow-primary/25 transition-all active:scale-95"
        >
          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" className="ml-1" />}
        </button>
        
        <button 
          onClick={() => handleSpeedChange(1)}
          className="p-3 glass-button rounded-full"
          title="Faster"
        >
          <FastForward className="w-5 h-5" />
        </button>

        <div className="w-[2px] h-8 bg-white/10 mx-2" />

        <button 
          onClick={() => {
            setTime(new Date());
            setTimeSpeed(1);
            setPlaying(true);
          }}
          className="p-3 glass-button rounded-full"
          title="Reset to Now"
        >
          <RotateCcw className="w-5 h-5" />
        </button>

        <div className="text-xs text-white/50 font-mono w-12 text-center">
          {speedDisplay}
        </div>
      </div>
    </div>
  );
}
