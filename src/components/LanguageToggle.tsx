import { useNav } from '@/lib/NavigationContext';
import { t } from '@/lib/i18n';
import { type Language } from '@/lib/i18n';

export default function LanguageToggle() {
  const { language, setLanguage } = useNav();
  const langs: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'hi', label: 'HI' },
    { code: 'te', label: 'TE' },
  ];

  return (
    <div className="flex gap-1 bg-muted rounded-lg p-0.5">
      {langs.map(l => (
        <button
          key={l.code}
          onClick={() => setLanguage(l.code)}
          className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-all duration-200 ${
            language === l.code
              ? 'bg-primary text-primary-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}
