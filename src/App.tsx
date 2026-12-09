import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CVModal } from './components/CVModal';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background text-neutral-900 dark:text-neutral-100 flex flex-col w-full overflow-x-clip transition-colors duration-200">
        <Navbar onOpenCv={() => setIsCvOpen(true)} />
        <main className="flex-grow pt-16">
          <Hero onOpenCv={() => setIsCvOpen(true)} />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
        <CVModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
      </div>
    </LanguageProvider>
  );
}

export default App;
