import { useNav } from '@/lib/NavigationContext';
import { t } from '@/lib/i18n';
import { Compass, Map, Clock, Settings } from 'lucide-react';
import type { AppScreen } from '@/lib/NavigationContext';

export default function BottomNav() {
  const { screen, setScreen, language } = useNav();

  const items: { id: AppScreen; icon: typeof Compass; label: string }[] = [
    { id: 'home', icon: Compass, label: t('navigate', language) },
    { id: 'map', icon: Map, label: t('map', language) },
    { id: 'home', icon: Clock, label: t('history', language) },
    { id: 'home', icon: Settings, label: t('settings', language) },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50 safe-area-bottom">
      <div className="max-w-lg mx-auto flex items-center justify-around py-2 px-4">
        {items.map((item, i) => {
          const Icon = item.icon;
          const active = i === 0 && (screen === 'home' || screen === 'directory')
            || i === 1 && screen === 'map';
          return (
            <button
              key={i}
              onClick={() => setScreen(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-all duration-200 active:scale-95 ${
                active ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 1.5} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
