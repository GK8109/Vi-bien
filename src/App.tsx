import { useEffect, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { QRWelcomeBanner } from './components/QRWelcomeBanner';
import { HeroSection } from './components/HeroSection';
import { GiftTiersSection } from './components/GiftTiersSection';
import { BoxBuilderSection } from './components/BoxBuilderSection';
import { ExploreTranDeSection } from './components/ExploreTranDeSection';
import { PostcardsAndQRSection } from './components/PostcardsAndQRSection';
import { ProjectImpactSection } from './components/ProjectImpactSection';
import { SurveyAndContactSection, type SurveyEntry } from './components/SurveyAndContactSection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PRESET_COMBOS, type TierId } from './data/products';
import { siteConfig } from './data/siteConfig';

interface AnalyticsData {
  visits: number;
  qrScans: number;
}

function loadAnalytics(): AnalyticsData {
  try {
    const raw = window.localStorage.getItem(siteConfig.storageKeys.analytics);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AnalyticsData>;
      return {
        visits: typeof parsed.visits === 'number' ? parsed.visits : 0,
        qrScans: typeof parsed.qrScans === 'number' ? parsed.qrScans : 0,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return { visits: 0, qrScans: 0 };
}

function saveAnalytics(data: AnalyticsData) {
  try {
    window.localStorage.setItem(siteConfig.storageKeys.analytics, JSON.stringify(data));
  } catch {
    // Ignore storage write errors
  }
}

function loadSurveys(): SurveyEntry[] {
  try {
    const raw = window.localStorage.getItem(siteConfig.storageKeys.surveys);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    // Ignore storage errors
  }
  return [];
}

function AppContent() {
  const [selectedTier, setSelectedTier] = useState<TierId>('special');
  const [quantities, setQuantities] = useState<Record<string, number>>(() => ({
    ...PRESET_COMBOS.special,
  }));
  const [qrBannerOpen, setQrBannerOpen] = useState(false);
  const [analytics, setAnalytics] = useState<AnalyticsData>({ visits: 1, qrScans: 0 });
  const [surveys, setSurveys] = useState<SurveyEntry[]>(() => loadSurveys());
  const [activeSection, setActiveSection] = useState<string>('top');

  // Track active section for the mobile bottom navigation bar
  useEffect(() => {
    const sectionIds = ['hop-qua', 'tuy-chinh', 'kham-pha', 'buu-anh-qr', 'du-an', 'khao-sat'];
    const updateActive = () => {
      let current = 'top';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  // Initialize visit & QR scan counters on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromQR = params.get('source') === 'qr';
    const current = loadAnalytics();
    const updated: AnalyticsData = {
      visits: current.visits + 1,
      qrScans: fromQR ? current.qrScans + 1 : current.qrScans,
    };
    saveAnalytics(updated);
    setAnalytics(updated);
    if (fromQR) {
      setQrBannerOpen(true);
    }
  }, []);

  const handleOpenQRWelcome = () => {
    const next: AnalyticsData = {
      ...analytics,
      qrScans: analytics.qrScans + 1,
    };
    saveAnalytics(next);
    setAnalytics(next);
    setQrBannerOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTier = (tierId: TierId) => {
    setSelectedTier(tierId);
    setQuantities({ ...PRESET_COMBOS[tierId] });
  };

  const handleChangeQuantity = (itemId: string, delta: number) => {
    setQuantities((prev) => {
      const nextQty = Math.max(0, (prev[itemId] ?? 0) + delta);
      const next = { ...prev };
      if (nextQty === 0) {
        delete next[itemId];
      } else {
        next[itemId] = nextQty;
      }
      return next;
    });
  };

  const handleApplyPreset = (tierId: TierId) => {
    setQuantities({ ...PRESET_COMBOS[tierId] });
  };

  const handleClearSelection = () => {
    setQuantities({});
  };

  const handleAddSurvey = (entry: SurveyEntry) => {
    const next = [entry, ...surveys];
    setSurveys(next);
    try {
      window.localStorage.setItem(siteConfig.storageKeys.surveys, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleClearSurveys = () => {
    setSurveys([]);
    try {
      window.localStorage.removeItem(siteConfig.storageKeys.surveys);
    } catch {
      // Ignore storage errors
    }
  };

  const totalSelectedPacks = Object.values(quantities).reduce((sum, n) => sum + n, 0);

  return (
    <div className="min-h-screen flex flex-col bg-cream text-ink">
      <QRWelcomeBanner
        open={qrBannerOpen}
        qrScanCount={analytics.qrScans}
        onClose={() => setQrBannerOpen(false)}
      />
      <Navbar
        selectedItemCount={totalSelectedPacks}
        onOpenQRWelcome={handleOpenQRWelcome}
      />
      <main className="flex-1">
        <HeroSection onOpenQRWelcome={handleOpenQRWelcome} />
        <GiftTiersSection
          selectedTier={selectedTier}
          onSelectTier={handleSelectTier}
        />
        <BoxBuilderSection
          selectedTier={selectedTier}
          onSelectTier={handleSelectTier}
          quantities={quantities}
          onChangeQuantity={handleChangeQuantity}
          onApplyPreset={handleApplyPreset}
          onClearSelection={handleClearSelection}
        />
        <ExploreTranDeSection />
        <PostcardsAndQRSection onSimulateQRScan={handleOpenQRWelcome} />
        <ProjectImpactSection
          visitCount={analytics.visits}
          qrScanCount={analytics.qrScans}
          surveyCount={surveys.length}
        />
        <SurveyAndContactSection
          surveys={surveys}
          onAddSurvey={handleAddSurvey}
          onClearSurveys={handleClearSurveys}
        />
      </main>
      <Footer />
      <MobileBottomNav activeSection={activeSection} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
