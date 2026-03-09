import { useState } from "react";
import { MapPin, Search, Navigation, Save, Trash2 } from "lucide-react";
import { useAppStore } from "@/store/use-app-store";
import { useLocations, useCreateLocation, useDeleteLocation } from "@/hooks/use-locations";
import * as Dialog from "@radix-ui/react-dialog";

export function LocationControls() {
  const { location, setLocation } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);
  const [newLocName, setNewLocName] = useState("");
  
  const { data: savedLocations = [] } = useLocations();
  const createLocation = useCreateLocation();
  const deleteLocation = useDeleteLocation();

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          name: "Current Location"
        });
      });
    }
  };

  const handleSaveCurrent = () => {
    if (!newLocName) return;
    createLocation.mutate({
      name: newLocName,
      latitude: location.lat,
      longitude: location.lng
    });
    setNewLocName("");
  };

  return (
    <>
      <div className="absolute top-8 left-8 glass-panel rounded-2xl p-4 flex items-center gap-4 cursor-pointer hover:bg-slate-900/80 transition-colors" onClick={() => setIsOpen(true)}>
        <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30">
          <MapPin className="w-6 h-6 text-primary" />
        </div>
        <div>
          <div className="text-xs text-muted-foreground uppercase tracking-widest font-semibold mb-1">Observation Site</div>
          <div className="text-primary-foreground font-display text-lg">{location.name}</div>
          <div className="text-xs text-white/40 font-mono">
            {location.lat.toFixed(4)}°, {location.lng.toFixed(4)}°
          </div>
        </div>
      </div>

      <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50" />
          <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-panel p-8 rounded-3xl w-full max-w-md z-50 border border-white/10 shadow-2xl">
            <Dialog.Title className="text-2xl font-display font-bold text-white mb-6">
              Observation Site
            </Dialog.Title>

            <div className="space-y-6">
              {/* Current Status */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-sm text-muted-foreground mb-2">Currently Viewing From</div>
                <div className="font-display text-xl text-white mb-1">{location.name}</div>
                <div className="font-mono text-sm text-white/60">Lat: {location.lat.toFixed(4)} | Lng: {location.lng.toFixed(4)}</div>
              </div>

              {/* Actions */}
              <button 
                onClick={handleGetCurrentLocation}
                className="w-full flex items-center justify-center gap-2 p-3 rounded-xl bg-primary/20 text-primary hover:bg-primary/30 transition-colors border border-primary/30 font-semibold"
              >
                <Navigation className="w-5 h-5" />
                Use Device GPS
              </button>

              <div className="h-[1px] bg-white/10" />

              {/* Save Location */}
              <div className="space-y-3">
                <div className="text-sm font-semibold text-white/80">Save Current Location</div>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="E.g., Backyard Observatory"
                    className="flex-1 bg-black/50 border border-white/20 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    value={newLocName}
                    onChange={(e) => setNewLocName(e.target.value)}
                  />
                  <button 
                    onClick={handleSaveCurrent}
                    disabled={createLocation.isPending || !newLocName}
                    className="px-4 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-colors disabled:opacity-50"
                  >
                    {createLocation.isPending ? "..." : <Save className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Saved Locations List */}
              <div className="space-y-3">
                <div className="text-sm font-semibold text-white/80">Saved Locations</div>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                  {savedLocations.length === 0 ? (
                    <div className="text-sm text-white/40 italic">No saved locations.</div>
                  ) : (
                    savedLocations.map(loc => (
                      <div key={loc.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/20 transition-colors group">
                        <div 
                          className="flex-1 cursor-pointer"
                          onClick={() => {
                            setLocation({ lat: loc.latitude, lng: loc.longitude, name: loc.name });
                            setIsOpen(false);
                          }}
                        >
                          <div className="text-white font-medium">{loc.name}</div>
                          <div className="text-xs text-white/40 font-mono mt-1">{loc.latitude.toFixed(2)}, {loc.longitude.toFixed(2)}</div>
                        </div>
                        <button 
                          onClick={() => deleteLocation.mutate(loc.id)}
                          className="p-2 text-white/40 hover:text-destructive hover:bg-destructive/20 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <Dialog.Close asChild>
              <button className="mt-8 w-full py-3 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors font-semibold">
                Done
              </button>
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
