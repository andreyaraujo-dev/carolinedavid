import { useCallback, useState } from 'react';
import { Navigation } from '../components/Navigation';
import { Hero } from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { BrandIdentities } from '../components/BrandIdentities';
import { SocialMedia } from '../components/SocialMedia';
import { Services } from '../components/Services';
import { Approach } from '../components/Approach';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { ProjectModal } from '../components/ProjectModal';
import type { Project } from '../data/projects';

export function Home() {
  const [openProject, setOpenProject] = useState<Project | null>(null);

  const scrollToSection = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const closeModal = useCallback(() => setOpenProject(null), []);

  return (
    <div className="min-h-screen bg-brand-paper font-body text-brand-ink">
      <Navigation />

      <main>
        <Hero
          onContactClick={() => scrollToSection('contato')}
          onWorkClick={() => scrollToSection('trabalhos')}
        />
        <Marquee />
        <BrandIdentities onOpen={setOpenProject} />
        <SocialMedia onOpen={setOpenProject} />
        <Services />
        <Approach />
        <Contact />
      </main>

      <Footer />

      <ProjectModal project={openProject} onClose={closeModal} />
    </div>
  );
}
