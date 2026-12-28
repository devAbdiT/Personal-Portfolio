import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Background } from './components/Background';
import { SideNav } from './components/SideNav';
import { MobileNav } from './components/MobileNav';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { Cursor } from './components/Cursor';
import { ScrollProgress } from './components/ScrollProgress';
import { KeyboardNavigation } from './components/KeyboardNavigation';
import { TerminalOverlay } from './components/TerminalOverlay';
import { DynamicTitle } from './components/DynamicTitle';
import { IntroAnimation } from './components/IntroAnimation';
import { AudioToggle } from './components/AudioToggle';
import { PowerModeProvider } from './contexts/PowerModeContext';
import { AudioProvider } from './contexts/AudioContext';

export default function App() {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <PowerModeProvider>
        <AudioProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary-500 focus:text-slate-950 focus:font-semibold"
          >
            Skip to main content
          </a>
          <IntroAnimation />
          <DynamicTitle />
          <TerminalOverlay />
          <KeyboardNavigation />
          <ScrollProgress />
          <Cursor />
          <Background />
          <SideNav />
          <MobileNav />
          <ThemeSwitcher />
          <AudioToggle />
          <main id="main-content" className="pb-24 sm:pb-0 pl-0 sm:pl-32 md:pl-40 lg:pl-48 relative">
            <Hero />
            <Projects
              selectedSkill={selectedSkill}
              onClearSkill={() => setSelectedSkill(null)}
            />
            <Skills
              selectedSkill={selectedSkill}
              onSelectSkill={setSelectedSkill}
            />
            <Experience />
            <Contact />
            <Footer />
          </main>
        </AudioProvider>
      </PowerModeProvider>
    </MotionConfig>
  );
}
