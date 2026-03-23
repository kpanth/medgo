import { useNav } from '@/lib/NavigationContext';
import { t } from '@/lib/i18n';
import { departmentCards, rooms, findShortestPath, generateSteps } from '@/lib/hospitalData';
import LanguageToggle from './LanguageToggle';
import { Search, ChevronRight, Info, Bath, Phone, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

export default function DirectoryScreen() {
  const nav = useNav();
  const { language } = nav;
  const [search, setSearch] = useState('');

  const handleNavigateTo = (destId: string) => {
    nav.setDestination(destId);
    const result = findShortestPath(nav.currentLocation, destId);
    nav.setPath(result.path);
    nav.setTotalDistance(result.distance);
    nav.setSteps(generateSteps(result.path));
    nav.setCurrentStep(0);
    nav.setScreen('map');
  };

  const filteredRooms = rooms
    .filter(r => r.category !== 'corridor' && r.category !== 'elevator' && r.category !== 'stairs')
    .filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-card px-5 pt-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button onClick={() => nav.setScreen('home')} className="active:scale-95 transition-transform">
              <ArrowLeft size={20} className="text-foreground" />
            </button>
            <div>
              <h2 className="text-lg font-bold text-foreground">{t('hospitalName', language)}</h2>
              <p className="text-xs text-muted-foreground">{t('indoorNav', language)}</p>
            </div>
          </div>
          <LanguageToggle />
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder={t('searchPlaceholder', language)}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-muted rounded-xl py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground outline-none border-none"
          />
        </div>
      </div>

      <div className="px-5 pt-4 space-y-4 max-w-lg mx-auto">
        {/* Quick Navigation Grid */}
        {!search && (
          <>
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold tracking-widest text-muted-foreground">{t('quickNav', language)}</p>
              <button className="text-xs font-semibold text-primary">{t('viewAll', language)}</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {departmentCards.map((dept, i) => (
                <button
                  key={dept.id}
                  onClick={() => handleNavigateTo(dept.id)}
                  className={`${dept.color} text-primary-foreground rounded-2xl p-4 text-left transition-all duration-200 hover:brightness-110 active:scale-[0.97] animate-fade-up`}
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  <span className="text-2xl block mb-2">{dept.icon}</span>
                  <p className="font-bold text-sm">{dept.name}</p>
                  <p className="text-[10px] opacity-80 mt-1 bg-black/15 rounded-full px-2 py-0.5 inline-block font-medium">
                    {dept.floor}
                  </p>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Search Results or all rooms */}
        {search && (
          <div className="space-y-2">
            {filteredRooms.map(room => (
              <button
                key={room.id}
                onClick={() => handleNavigateTo(room.id)}
                className="w-full bg-card rounded-xl p-3.5 flex items-center justify-between medgo-shadow transition-all duration-200 hover:shadow-md active:scale-[0.98]"
              >
                <div className="text-left">
                  <p className="font-semibold text-sm text-foreground">{room.name}</p>
                  <p className="text-xs text-muted-foreground">Floor {room.floor}</p>
                </div>
                <ChevronRight size={16} className="text-muted-foreground" />
              </button>
            ))}
          </div>
        )}

        {/* Info Desk & Restrooms */}
        {!search && (
          <div className="space-y-2 animate-fade-up" style={{ animationDelay: '0.35s' }}>
            <button 
              onClick={() => handleNavigateTo('info-kiosk-g')}
              className="w-full bg-card rounded-xl p-3.5 flex items-center justify-between medgo-shadow transition-all hover:shadow-md active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <Info size={18} className="text-muted-foreground" />
                <span className="font-medium text-sm text-foreground">{t('infoDeskLabel', language)}</span>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </button>
            <button
              onClick={() => handleNavigateTo('toilet-g')}
              className="w-full bg-card rounded-xl p-3.5 flex items-center justify-between medgo-shadow transition-all hover:shadow-md active:scale-[0.98]"
            >
              <div className="flex items-center gap-3">
                <Bath size={18} className="text-muted-foreground" />
                <span className="font-medium text-sm text-foreground">{t('restrooms', language)}</span>
              </div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </button>
          </div>
        )}

        {/* Emergency Call */}
        <button
          onClick={() => handleNavigateTo('emergency')}
          className="w-full bg-destructive text-destructive-foreground py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all hover:brightness-110 active:scale-[0.98] animate-fade-up"
          style={{ animationDelay: '0.4s' }}
        >
          <Phone size={16} />
          {t('emergencyCall', language)}
        </button>
      </div>
    </div>
  );
}
