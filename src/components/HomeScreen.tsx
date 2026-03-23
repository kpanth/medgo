import { useNav } from '@/lib/NavigationContext';
import { t } from '@/lib/i18n';
import { rooms, findShortestPath, generateSteps, getRoomById } from '@/lib/hospitalData';
import LanguageToggle from './LanguageToggle';
import { Search, MapIcon, BookOpen, MapPin, Phone } from 'lucide-react';

export default function HomeScreen() {
  const nav = useNav();
  const { language } = nav;

  const locationOptions = rooms.filter(r => r.category !== 'corridor');

  const handleFindDept = () => nav.setScreen('directory');
  
  const handleNavigateTo = (destId: string) => {
    nav.setDestination(destId);
    const result = findShortestPath(nav.currentLocation, destId);
    nav.setPath(result.path);
    nav.setTotalDistance(result.distance);
    nav.setSteps(generateSteps(result.path));
    nav.setCurrentStep(0);
    nav.setScreen('map');
  };

  const commonDests = [
    { id: 'opd-registration', label: t('opdRegistration', language) },
    { id: 'outpatient-pharmacy', label: t('pharmacy', language) },
    { id: 'imaging-radiology', label: t('laboratory', language) },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-card px-5 pt-6 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight text-primary">M</span>
          <span className="text-lg font-bold tracking-tight text-medgo-red">e</span>
          <span className="text-lg font-bold tracking-tight text-primary">dGo</span>
        </div>
        <LanguageToggle />
      </div>

      <div className="px-5 pt-6 space-y-5 max-w-lg mx-auto">
        {/* Hospital Logo + Welcome */}
        <div className="text-center animate-fade-up" style={{ animationDelay: '0.05s' }}>
          <div className="w-16 h-16 bg-muted rounded-2xl mx-auto mb-4 flex items-center justify-center medgo-shadow">
            <span className="text-2xl">🏥</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground leading-tight" style={{ lineHeight: '1.2' }}>
            {t('welcome', language)}<br />{t('hospitalName', language)}
          </h1>
          <p className="text-muted-foreground text-sm mt-1.5">{t('tagline', language)}</p>
        </div>

        {/* Current Location Card */}
        <div className="bg-card rounded-2xl p-4 medgo-shadow animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <p className="text-[10px] font-bold tracking-widest text-primary mb-1.5">{t('yourLocation', language)}</p>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <MapPin size={18} className="text-primary" />
            </div>
            <select
              value={nav.currentLocation}
              onChange={e => nav.setCurrentLocation(e.target.value)}
              className="flex-1 bg-transparent text-foreground font-semibold text-sm border-none outline-none appearance-none cursor-pointer"
            >
              {locationOptions.map(r => (
                <option key={r.id} value={r.id}>{r.name} — Floor {r.floor}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Find Department Button */}
        <button
          onClick={handleFindDept}
          className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-semibold text-base flex items-center justify-center gap-2.5 medgo-shadow-lg transition-all duration-200 hover:brightness-110 active:scale-[0.98] animate-fade-up"
          style={{ animationDelay: '0.15s' }}
        >
          <Search size={18} />
          {t('findDept', language)}
        </button>

        {/* Full Map + Directory */}
        <div className="grid grid-cols-2 gap-3 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <button
            onClick={() => nav.setScreen('map')}
            className="bg-card rounded-2xl py-4 flex flex-col items-center gap-2 medgo-shadow transition-all duration-200 hover:shadow-md active:scale-[0.97]"
          >
            <MapIcon size={22} className="text-primary" />
            <span className="text-sm font-medium text-foreground">{t('fullMap', language)}</span>
          </button>
          <button
            onClick={() => nav.setScreen('directory')}
            className="bg-card rounded-2xl py-4 flex flex-col items-center gap-2 medgo-shadow transition-all duration-200 hover:shadow-md active:scale-[0.97]"
          >
            <BookOpen size={22} className="text-primary" />
            <span className="text-sm font-medium text-foreground">{t('directory', language)}</span>
          </button>
        </div>

        {/* Common Destinations */}
        <div className="animate-fade-up" style={{ animationDelay: '0.25s' }}>
          <p className="text-[10px] font-bold tracking-widest text-muted-foreground mb-2.5">{t('commonDest', language)}</p>
          <div className="flex gap-2 flex-wrap">
            {commonDests.map(d => (
              <button
                key={d.id}
                onClick={() => handleNavigateTo(d.id)}
                className="px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-semibold transition-all duration-200 hover:bg-primary/20 active:scale-95"
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency Button - sticky */}
      <div className="fixed bottom-16 left-0 right-0 px-5 pb-2 z-40">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => handleNavigateTo('emergency')}
            className="w-full bg-destructive text-destructive-foreground py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 shadow-lg transition-all duration-200 hover:brightness-110 active:scale-[0.98]"
          >
            <Phone size={18} />
            {t('emergency', language)}
          </button>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-muted-foreground text-[11px] mt-8 px-5">
        Gandhi Hospital, Musheerabad, Hyderabad, Telangana
      </div>
    </div>
  );
}
