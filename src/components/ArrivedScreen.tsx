import { useNav } from '@/lib/NavigationContext';
import { t } from '@/lib/i18n';
import { getRoomById } from '@/lib/hospitalData';
import { CheckCircle, Compass, LayoutGrid } from 'lucide-react';

export default function ArrivedScreen() {
  const nav = useNav();
  const { language, destination } = nav;
  const destRoom = getRoomById(destination);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="bg-card px-5 pt-6 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <span className="text-sm">🏥</span>
          </div>
          <span className="font-bold text-sm text-foreground">{t('hospitalName', language)}</span>
        </div>
        <button className="text-muted-foreground">•••</button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="w-24 h-24 rounded-full bg-medgo-green flex items-center justify-center mb-6 animate-fade-up">
          <CheckCircle size={48} className="text-primary-foreground" strokeWidth={2} />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2 animate-fade-up" style={{ lineHeight: '1.2', animationDelay: '0.05s' }}>
          {t('arrived', language)}
        </h1>
        <p className="text-muted-foreground text-sm animate-fade-up" style={{ animationDelay: '0.1s' }}>
          {t('arrivedSub', language)}
        </p>

        {/* Destination Card */}
        {destRoom && (
          <div className="bg-card rounded-2xl p-5 mt-8 w-full max-w-xs medgo-shadow animate-fade-up" style={{ animationDelay: '0.15s' }}>
            <p className="text-[10px] font-bold tracking-widest text-primary mb-1">{t('destination', language)}</p>
            <p className="text-lg font-bold text-foreground">{destRoom.name}</p>
            <p className="text-sm text-muted-foreground mt-1">📍 Floor {destRoom.floor}</p>
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="px-5 pb-8 space-y-3">
        <button
          onClick={() => nav.setScreen('directory')}
          className="w-full bg-primary text-primary-foreground py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 shadow-md transition-all hover:brightness-110 active:scale-[0.98]"
        >
          <Compass size={18} />
          {t('navAgain', language)}
        </button>
        <button
          onClick={() => nav.setScreen('home')}
          className="w-full bg-card text-foreground py-4 rounded-2xl font-medium text-base flex items-center justify-center gap-2 border border-border transition-all hover:bg-muted active:scale-[0.98]"
        >
          <LayoutGrid size={18} />
          {t('goMain', language)}
        </button>
      </div>
    </div>
  );
}
