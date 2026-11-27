/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useCallback, useEffect, useRef, useState} from 'react';
import ContactSection from './components/ContactSection';
import EnquireModal from './components/EnquireModal';
import HeroVideoStage from './components/HeroVideoStage';
import Navbar from './components/Navbar';
import ResidencesSection from './components/ResidencesSection';
import {CONTENT, LocaleCode, NavSectionId} from './data/harborluxContent';

export default function App() {
  const [locale, setLocale] = useState<LocaleCode>('en');
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [isScrolledPastTop, setIsScrolledPastTop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [enquireOpen, setEnquireOpen] = useState(false);
  const [selectedSuite, setSelectedSuite] = useState(CONTENT.en.homes.residences[0].name);

  const heroSeekRef = useRef<((scrollStop: number) => void) | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolledPastTop(y > 60);

      const contactEl = document.getElementById('talk-to-us');
      const homesEl = document.getElementById('skyline-homes');
      const firmEl = document.getElementById('the-firm');
      const threshold = window.innerHeight * 0.42;

      if (contactEl && contactEl.getBoundingClientRect().top <= threshold) {
        setActiveSection('contact');
      } else if (homesEl && homesEl.getBoundingClientRect().top <= threshold) {
        setActiveSection('homes');
      } else if (firmEl && firmEl.getBoundingClientRect().top <= threshold) {
        setActiveSection('firm');
      } else {
        setActiveSection('home');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const dictionary = CONTENT[locale];

  const handleNavigate = useCallback(
    (section: NavSectionId) => {
      setActiveSection(section);
      if (section === 'home') {
        window.scrollTo({top: 0, behavior: reducedMotion ? 'auto' : 'smooth'});
        return;
      }
      const targetId =
        section === 'firm' ? 'the-firm' : section === 'homes' ? 'skyline-homes' : 'talk-to-us';
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth'});
      }
    },
    [reducedMotion],
  );

  const handleRegisterSeek = useCallback((seekFn: (scrollStop: number) => void) => {
    heroSeekRef.current = seekFn;
  }, []);

  const handlePreviewChapter = useCallback((scrollStop: number) => {
    if (heroSeekRef.current) {
      heroSeekRef.current(scrollStop);
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  const handleRequestDossier = useCallback((residenceName: string) => {
    setSelectedSuite(residenceName);
    setEnquireOpen(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0A22] text-white selection:bg-[#F2B8C0] selection:text-[#180F3C]">
      <Navbar
        copy={dictionary.nav}
        activeSection={activeSection}
        locale={locale}
        isScrolledPastTop={isScrolledPastTop}
        onNavigate={handleNavigate}
        onLocaleChange={setLocale}
        onOpenEnquire={() => {
          setSelectedSuite(dictionary.homes.residences[0].name);
          setEnquireOpen(true);
        }}
      />

      <main>
        <HeroVideoStage
          copy={dictionary.hero}
          reducedMotion={reducedMotion}
          onRegisterSeek={handleRegisterSeek}
        />

        <ResidencesSection
          firmCopy={dictionary.firm}
          homesCopy={dictionary.homes}
          onPreviewChapter={handlePreviewChapter}
          onRequestDossier={handleRequestDossier}
        />
      </main>

      <ContactSection
        copy={dictionary.contact}
        navCopy={dictionary.nav}
        residences={dictionary.homes.residences}
        onNavigate={handleNavigate}
      />

      <EnquireModal
        isOpen={enquireOpen}
        initialSuite={selectedSuite}
        modalCopy={dictionary.modal}
        formCopy={dictionary.contact.form}
        residences={dictionary.homes.residences}
        onClose={() => setEnquireOpen(false)}
      />
    </div>
  );
}
