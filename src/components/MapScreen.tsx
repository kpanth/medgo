import { useNav } from '@/lib/NavigationContext';
import { t } from '@/lib/i18n';
import { getRoomById } from '@/lib/hospitalData';
import FloorPlan from './FloorPlan';
import { ArrowLeft, Search } from 'lucide-react';
import { useState } from 'react';

export default function MapScreen() {
  const nav = useNav();
  const { language, path, destination, totalDistance, currentLocation } = nav;
  const [activeFloor, setActiveFloor] = useState(() => {
    const dest = getRoomById(destination);
    return dest?.floor || 1;
  });

  const destRoom = getRoomById(destination);
  const estMins = Math.max(1, Math.ceil(totalDistance / 60));

  const handleStartNav = () => {
    if (nav.steps.length > 0) {
      nav.setCurrentStep(0);
      nav.setScreen('navigation');
    }
  };

  const floors = [
    { num: 1, label: 'G' },
    { num: 2, label: '2' },
    { num: 3, label: '3' },
    { num: 4, label: '4' },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-card px-5 pt-6 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => nav.setScreen('home')} className="active:scale-95 transition-transform">
            <ArrowLeft size={20} className="text-foreground" />
          </button>
          <div>
            <h2 className="text-sm font-bold text-foreground uppercase tracking-wide">{t('hospitalName', language)}</h2>
            <p className="text-xs text-muted-foreground">Main Building</p>
          </div>
        </div>
        <button className="p-2">
          <Search size={18} className="text-muted-foreground" />
        </button>
      </div>

      <div className="px-5 pt-4 max-w-lg mx-auto space-y-4">
        {/* Map Area with floor switcher */}
        <div className="relative animate-fade-up">
          <FloorPlan
            floor={activeFloor}
            pathRoomIds={path}
            fromId={currentLocation}
            toId={destination}
          />
          {/* Floor switcher */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex flex-col gap-1">
            {floors.map(f => (
              <button
                key={f.num}
                onClick={() => setActiveFloor(f.num)}
                className={`w-8 h-8 rounded-lg text-xs font-bold transition-all duration-200 active:scale-95 ${
                  activeFloor === f.num
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-card text-muted-foreground border border-border'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* You Are Here label */}
          <div className="absolute bottom-3 left-3 bg-medgo-green text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full">
            {t('youAreHere', language)}
          </div>
        </div>

        {/* Destination Card */}
        {destRoom && (
          <div className="bg-card rounded-2xl p-4 medgo-shadow flex items-center justify-between animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-lg">🚶</span>
              </div>
              <div>
                <p className="font-bold text-sm text-foreground">{destRoom.name}</p>
                <p className="text-xs text-muted-foreground">
                  {totalDistance} {t('meters', language)} • {t('estTime', language)} {estMins} {t('mins', language)}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-muted-foreground font-medium">{t('floor', language)}</p>
              <p className="text-2xl font-bold text-foreground tabular-nums">
                {destRoom.floor === 1 ? 'G' : `0${destRoom.floor}`}
              </p>
            </div>
          </div>
        )}

        {/* Start Navigation */}
        {destRoom && nav.steps.length > 0 && (
          <button
            onClick={handleStartNav}
            className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-bold text-base medgo-shadow-lg transition-all duration-200 hover:brightness-110 active:scale-[0.98] animate-fade-up"
            style={{ animationDelay: '0.15s' }}
          >
            {t('startNav', language)}
          </button>
        )}
      </div>
    </div>
  );
}
