import { LazyMotion, MotionConfig } from 'framer-motion';
import { Cursor } from './components/Cursor';
import { Dock } from './components/Dock';
import { ToastProvider } from './components/Toast';
import { TopBar } from './components/TopBar';
import { GestureProvider } from './gestures/GestureProvider';
import { Contact } from './sections/Contact/Contact';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero/Hero';
import { Journey } from './sections/Journey/Journey';
import { Projects } from './sections/Projects/Projects';
import { Stats } from './sections/Stats';
import { Toolbox } from './sections/Toolbox';
import { Work } from './sections/Work/Work';

const loadMotionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default);

export default function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <ToastProvider>
          <GestureProvider>
            <a
              href="#main"
              className="btn btn-accent btn-sm fixed top-3 left-3 z-[90] -translate-y-20 focus:translate-y-0"
            >
              Skip to content
            </a>
            <div className="grain" aria-hidden="true" />
            <TopBar />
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
            <Dock />
            <Cursor />
          </GestureProvider>
        </ToastProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
