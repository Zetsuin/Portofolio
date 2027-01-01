import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router';
import { AnimatePresence } from 'motion/react';
import { SfxProvider } from './hooks/useSfx';
import { WipeCurtain } from './components/Transition';
import SoundToggle from './components/SoundToggle';
import CustomCursor from './components/CustomCursor';
import Title from './pages/Title';
import Command from './pages/Command';
import Status from './pages/Status';
import DataSave from './pages/DataSave';
import Skill from './pages/Skill';
import Calendar from './pages/Calendar';
import Talk from './pages/Talk';
import NotFound from './pages/NotFound';

function RoutedApp() {
  const location = useLocation();
  const navigate = useNavigate();
  const [wiping, setWiping] = useState(false);
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleNavigate = useCallback(
    (to) => {
      if (to === location.pathname) return;
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        navigate(to);
        return;
      }

      setWiping(true);
      const mid = window.setTimeout(() => {
        navigate(to);
      }, 240);
      const end = window.setTimeout(() => {
        setWiping(false);
      }, 620);
      timersRef.current = [mid, end];
    },
    [location.pathname, navigate]
  );

  return (
    <>
      <CustomCursor />
      <SoundToggle />
      <WipeCurtain active={wiping} />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Title onNavigate={handleNavigate} />} />
          <Route path="/menu" element={<Command onNavigate={handleNavigate} />} />
          <Route path="/about" element={<Status onNavigate={handleNavigate} />} />
          <Route path="/projects" element={<DataSave onNavigate={handleNavigate} />} />
          <Route path="/skills" element={<Skill onNavigate={handleNavigate} />} />
          <Route path="/journey" element={<Calendar onNavigate={handleNavigate} />} />
          <Route path="/contact" element={<Talk onNavigate={handleNavigate} />} />
          <Route path="*" element={<NotFound onNavigate={handleNavigate} />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <SfxProvider>
      <BrowserRouter>
        <RoutedApp />
      </BrowserRouter>
    </SfxProvider>
  );
}
