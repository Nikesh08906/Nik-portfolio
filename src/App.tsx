import { Navbar } from './components/Navbar';
import { ToastProvider } from './components/Toast';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { Hero } from './sections/Hero';
import { Journey } from './sections/Journey';
import { Projects } from './sections/Projects';
import { Stats } from './sections/Stats';
import { Toolbox } from './sections/Toolbox';
import { Work } from './sections/Work';

export default function App() {
  return (
    <ToastProvider>
      <a
        href="#main"
        className="bg-accent text-bg fixed top-3 left-3 z-[80] -translate-y-20 rounded-full px-4 py-2 text-sm font-medium focus:translate-y-0"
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
    </ToastProvider>
  );
}
