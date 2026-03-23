import { NavigationProvider, useNav } from '@/lib/NavigationContext';
import HomeScreen from '@/components/HomeScreen';
import DirectoryScreen from '@/components/DirectoryScreen';
import MapScreen from '@/components/MapScreen';
import NavigationScreen from '@/components/NavigationScreen';
import ArrivedScreen from '@/components/ArrivedScreen';
import BottomNav from '@/components/BottomNav';

function AppContent() {
  const { screen } = useNav();

  return (
    <div className="max-w-lg mx-auto relative min-h-screen bg-background">
      {screen === 'home' && <HomeScreen />}
      {screen === 'directory' && <DirectoryScreen />}
      {screen === 'map' && <MapScreen />}
      {screen === 'navigation' && <NavigationScreen />}
      {screen === 'arrived' && <ArrivedScreen />}
      {screen !== 'navigation' && screen !== 'arrived' && <BottomNav />}
    </div>
  );
}

export default function Index() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}
