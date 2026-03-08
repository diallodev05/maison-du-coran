import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AudioProvider } from './contexts/AudioContext';
import { AudioPlayerWidget } from './components/audio/AudioPlayerWidget';
import { AppLayout } from './components/layout/AppLayout';
import { HomeScreen } from './screens/HomeScreen';
import { ReadScreen } from './screens/ReadScreen';
import { ListenScreen } from './screens/ListenScreen';
import { MemorizeScreen } from './screens/MemorizeScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';

function App() {
  const isAuthenticated = true; // Replace with real auth state

  return (
    <BrowserRouter>
      <AudioProvider>
        <Routes>
          <Route path="/onboarding" element={<OnboardingScreen />} />
          <Route path="/" element={isAuthenticated ? <AppLayout /> : <Navigate to="/onboarding" replace />}>
            <Route index element={<HomeScreen />} />
            <Route path="ecouter" element={<ListenScreen />} />
            <Route path="memoriser" element={<MemorizeScreen />} />
            <Route path="progres" element={<ProgressScreen />} />
          </Route>
          <Route path="/lire" element={<ReadScreen />} />
        </Routes>
        <AudioPlayerWidget />
      </AudioProvider>
    </BrowserRouter>
  );
}

export default App;
