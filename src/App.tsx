import { LazyMotion, MotionConfig } from 'framer-motion';
import { Cursor } from './components/Cursor';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ToastProvider } from './components/Toast';
import { GestureProvider } from './gestures/GestureProvider';
import { useScrollReveals } from './hooks/useScrollReveals';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Journey } from './sections/Journey';
import { Projects } from './sections/Projects';
import { Stats } from './sections/Stats';
import { Toolbox } from './sections/Toolbox';
import { Work } from './sections/Work';

const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default);

export default function App() {
  useSmoothScroll();
  useScrollReveals();

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <GestureProvider>
            <a
              href="#main"
              className="fixed top-3 left-3 z-[80] -translate-y-20 rounded-full bg-accent px-4 py-2 text-sm font-medium text-bg focus:translate-y-0"
            >
              Skip to content
            </a>
            <div className="grain" aria-hidden="true" />
            <main id="main">
              <Hero />
              <Stats />
              <Work />
              <Projects />
              <Journey />
              <Toolbox />
              <Contact />
            </main>
            <Footer />
            <Navbar />
            <Cursor />
            <Preloader />
          </GestureProvider>
        </ToastProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
