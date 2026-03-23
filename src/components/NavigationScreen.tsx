import { useNav } from '@/lib/NavigationContext';
import { t } from '@/lib/i18n';
import { ArrowUp, CornerUpLeft, CornerUpRight, ArrowUpCircle, Footprints } from 'lucide-react';

export default function NavigationScreen() {
  const nav = useNav();
  const { language, steps, currentStep, totalDistance } = nav;
  const step = steps[currentStep];
  const totalSteps = steps.length;
  const progress = ((currentStep + 1) / totalSteps) * 100;
  const remainingDist = steps.slice(currentStep).reduce((s, st) => s + st.distance, 0);
  const minsLeft = Math.max(1, Math.ceil(remainingDist / 60));

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      nav.setCurrentStep(currentStep + 1);
    } else {
      nav.setScreen('arrived');
    }
  };

  const DirectionIcon = () => {
    const size = 64;
    switch (step?.direction) {
      case 'left': return <CornerUpLeft size={size} className="text-primary" strokeWidth={2.5} />;
      case 'right': return <CornerUpRight size={size} className="text-primary" strokeWidth={2.5} />;
      case 'elevator': return <ArrowUpCircle size={size} className="text-primary" strokeWidth={2} />;
      case 'stairs': return <Footprints size={size} className="text-primary" strokeWidth={2} />;
      case 'arrive': return <span className="text-6xl">📍</span>;
      default: return <ArrowUp size={size} className="text-primary" strokeWidth={2.5} />;
    }
  };

  if (!step) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress bar */}
      <div className="bg-card px-5 pt-8 pb-4">
        <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-6" />
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium text-foreground">
            {t('step', language)} {currentStep + 1} {t('of', language)} {totalSteps}
          </p>
          <p className="text-sm font-semibold text-primary">{minsLeft} {t('minsLeft', language)}</p>
        </div>
        <div className="w-full bg-muted rounded-full h-1.5">
          <div
            className="bg-primary h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Direction Display */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center mb-8 animate-fade-up">
          <DirectionIcon />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2 animate-fade-up" style={{ lineHeight: '1.2', animationDelay: '0.05s' }}>
          {step.instruction.split('(')[0].trim()}
        </h2>
        {step.distance > 0 && step.direction !== 'arrive' && (
          <p className="text-muted-foreground text-base animate-fade-up" style={{ animationDelay: '0.1s' }}>
            {t('for', language)} {step.distance} {t('meters', language)}
          </p>
        )}
      </div>

      {/* Landmark hint */}
      <div className="px-5 mb-4 animate-fade-up" style={{ animationDelay: '0.15s' }}>
        <div className="bg-muted rounded-2xl h-32 flex items-center justify-between px-4 overflow-hidden relative">
          <div className="absolute top-2 left-3 bg-card text-foreground text-[9px] font-bold px-2 py-0.5 rounded shadow-sm">
            {t('landmarkHint', language)}
          </div>
          <div className="absolute top-2 right-3 bg-card text-foreground text-[9px] font-bold px-2 py-0.5 rounded shadow-sm">
            {t('liveView', language)}
          </div>
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
          </div>
        </div>
      </div>

      {/* Buttons */}
      <div className="px-5 pb-8 space-y-3">
        <button
          onClick={handleNext}
          className="w-full bg-medgo-green text-primary-foreground py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2 shadow-md transition-all hover:brightness-110 active:scale-[0.98]"
        >
          {currentStep < totalSteps - 1 ? `${t('nextStep', language)} →` : '🏁 Finish'}
        </button>
        <button
          onClick={() => nav.setScreen('home')}
          className="w-full py-3 text-sm font-medium text-muted-foreground transition-all hover:text-foreground active:scale-[0.98]"
        >
          {t('cancelNav', language)}
        </button>
      </div>
    </div>
  );
}
