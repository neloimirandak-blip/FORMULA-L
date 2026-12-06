/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ActionModals } from './components/ActionModals';
import { AuthorAndTestimonialsSection } from './components/AuthorAndTestimonialsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MethodAndModulesSection } from './components/MethodAndModulesSection';
import { OfferAndFaqSection } from './components/OfferAndFaqSection';
import { ValueAndAudienceSection } from './components/ValueAndAudienceSection';
import { COURSE_CTA_URL, DEFAULT_OFFER_CONFIG } from './data/courseContent';
import { ActiveModal, CourseOfferConfig } from './types/course';

const STORAGE_KEY = 'formula_lancamento_offer_config_v3';

export default function App() {
  const [config, setConfig] = useState<CourseOfferConfig>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_OFFER_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback to defaults if storage is unavailable
    }
    return DEFAULT_OFFER_CONFIG;
  });

  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [adminInitialTab, setAdminInitialTab] = useState<'offer' | 'testimonials'>('offer');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage write errors
    }
  }, [config]);

  const navigateToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openAdminAtTab = (tab: 'offer' | 'testimonials') => {
    setAdminInitialTab(tab);
    setActiveModal('admin');
  };

  const activeCtaUrl = config.checkoutUrl?.trim() || COURSE_CTA_URL;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#05030A] text-[#F5F3FF]">
      <Header
        onNavigateSection={navigateToSection}
        ctaUrl={activeCtaUrl}
      />

      <main>
        <HeroSection
          ctaUrl={activeCtaUrl}
          onOpenMembersInfo={() => setActiveModal('members')}
        />

        <ValueAndAudienceSection />

        <MethodAndModulesSection />

        <AuthorAndTestimonialsSection testimonials={config.testimonials} />

        <OfferAndFaqSection
          config={config}
          onOpenMembers={() => setActiveModal('members')}
        />
      </main>

      <Footer
        onNavigateSection={navigateToSection}
        onOpenModal={(modal) => {
          if (modal === 'admin') {
            openAdminAtTab('offer');
          } else {
            setActiveModal(modal);
          }
        }}
      />

      <ActionModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        config={config}
        onSaveConfig={setConfig}
        onGoToOffer={() => navigateToSection('oferta')}
        initialAdminTab={adminInitialTab}
      />
    </div>
  );
}
