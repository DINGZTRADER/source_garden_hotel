import React, { Suspense, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  CalendarDays,
  ChevronLeft,
  Clock3,
  MapPin,
  MessageCircle,
  PartyPopper,
  Phone,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import HeroSection from './components/site/HeroSection';
import ProgressSteps from './components/site/ProgressSteps';
import ServiceSelectionStep from './components/site/ServiceSelectionStep';
import ItemSelectionStep from './components/site/ItemSelectionStep';
import CheckoutStep from './components/site/CheckoutStep';
import ConfirmationStep from './components/site/ConfirmationStep';
import { SERVICE_CATALOG, SERVICE_ICONS } from './data/serviceCatalog';
import { buildWhatsappMessage, openWhatsAppCheckout } from './lib/whatsapp';

const LegacyAdminApp = React.lazy(() => import('./admin/LegacyAdminApp'));

const LEGACY_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAd03xR3fq83zAHYufbDLL_Rql4sv9Dlbg',
  authDomain: 'source-garden-hms.firebaseapp.com',
  projectId: 'source-garden-hms',
  storageBucket: 'source-garden-hms.firebasestorage.app',
  messagingSenderId: '611457193590',
  appId: '1:611457193590:web:72dff36e998af08d8b7157',
  measurementId: 'G-VFB98C51K6',
};

const STEP_PATHS = {
  home: '/',
  service: '/service',
  item: '/item',
  checkout: '/checkout',
  confirmation: '/confirmation',
};

const PATH_TO_STEP = {
  '/': 'home',
  '/service': 'service',
  '/item': 'item',
  '/checkout': 'checkout',
  '/confirmation': 'confirmation',
};

const STEP_SEQUENCE = ['home', 'service', 'item', 'checkout', 'confirmation'];

const initialForm = {
  name: '',
  phone: '',
  date: '',
  guests: '2',
  notes: '',
};

const quickPillars = [
  {
    title: 'Rooms',
    icon: BedDouble,
    description: 'Fast reservation flow for stays, day use, and weekend getaways.',
  },
  {
    title: 'Dining',
    icon: UtensilsCrossed,
    description: 'Pre-order meals and reserve garden tables without calling first.',
  },
  {
    title: 'Events',
    icon: PartyPopper,
    description: 'Send event requests to WhatsApp with guest count and preferred date.',
  },
];

if (typeof window !== 'undefined') {
  window.__firebase_config = JSON.stringify(LEGACY_FIREBASE_CONFIG);
  window.__app_id = 'source-garden-hotel';
}

function normalizePath(pathname) {
  if (!pathname || pathname === '') return '/';
  const trimmed = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (trimmed.startsWith('/admin')) return '/admin';
  if (PATH_TO_STEP[trimmed]) return trimmed;
  return '/';
}

function usePathNavigation() {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => setPathname(normalizePath(window.location.pathname));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (nextPath, options = {}) => {
    const normalized = normalizePath(nextPath);
    if (normalized === pathname) return;
    if (options.replace) {
      window.history.replaceState({}, '', normalized);
    } else {
      window.history.pushState({}, '', normalized);
    }
    setPathname(normalized);
  };

  return { pathname, navigate };
}

function useLegacyAdminAssets(enabled) {
  const [ready, setReady] = useState(!enabled);

  useEffect(() => {
    if (!enabled) {
      setReady(true);
      return undefined;
    }

    const existing = document.querySelector('script[data-tailwind-admin="true"]');
    if (existing) {
      setReady(true);
      return undefined;
    }

    setReady(false);
    const script = document.createElement('script');
    script.src = 'https://cdn.tailwindcss.com/3.4.17';
    script.async = true;
    script.dataset.tailwindAdmin = 'true';
    script.onload = () => setReady(true);
    document.head.appendChild(script);

    return () => {
      script.onload = null;
    };
  }, [enabled]);

  return ready;
}

function GuestApp({ pathname, navigate }) {
  const [selectedServiceId, setSelectedServiceId] = useState('rooms');
  const [selectedItemId, setSelectedItemId] = useState('');
  const [checkoutForm, setCheckoutForm] = useState(initialForm);
  const [lastSubmission, setLastSubmission] = useState(null);

  const step = PATH_TO_STEP[pathname] ?? 'home';
  const selectedService = useMemo(
    () => SERVICE_CATALOG.find((service) => service.id === selectedServiceId) ?? SERVICE_CATALOG[0],
    [selectedServiceId],
  );
  const selectedItem = useMemo(
    () => selectedService.items.find((item) => item.id === selectedItemId) ?? null,
    [selectedItemId, selectedService],
  );
  const currentStepIndex = STEP_SEQUENCE.indexOf(step);

  useEffect(() => {
    if (step === 'item' && !selectedService) {
      navigate(STEP_PATHS.service, { replace: true });
      return;
    }

    if (step === 'checkout' && !selectedItem) {
      navigate(selectedService ? STEP_PATHS.item : STEP_PATHS.service, { replace: true });
      return;
    }

    if (step === 'confirmation' && !lastSubmission) {
      navigate(selectedItem ? STEP_PATHS.checkout : STEP_PATHS.home, { replace: true });
    }
  }, [lastSubmission, navigate, selectedItem, selectedService, step]);

  const goToStep = (nextStep) => {
    if (nextStep === 'service') {
      navigate(STEP_PATHS.service);
      return;
    }

    if (nextStep === 'item') {
      navigate(STEP_PATHS.item);
      return;
    }

    if (nextStep === 'checkout') {
      if (!selectedItem) {
        navigate(STEP_PATHS.item);
        return;
      }
      navigate(STEP_PATHS.checkout);
      return;
    }

    if (nextStep === 'confirmation') {
      if (!lastSubmission) {
        navigate(selectedItem ? STEP_PATHS.checkout : STEP_PATHS.item);
        return;
      }
      navigate(STEP_PATHS.confirmation);
      return;
    }

    navigate(STEP_PATHS.home);
  };

  const handlePrimaryHomeAction = (serviceId) => {
    setSelectedServiceId(serviceId);
    setSelectedItemId('');
    setLastSubmission(null);
    navigate(STEP_PATHS.service);
  };

  const handleServiceChange = (serviceId) => {
    setSelectedServiceId(serviceId);
    setSelectedItemId('');
    setLastSubmission(null);
    setCheckoutForm((previous) => ({
      ...previous,
      guests: serviceId === 'events' ? '40' : previous.guests,
    }));
    navigate(STEP_PATHS.item);
  };

  const handleItemSelect = (itemId) => {
    setSelectedItemId(itemId);
    setLastSubmission(null);
    navigate(STEP_PATHS.checkout);
  };

  const handleFieldChange = (field, value) => {
    setCheckoutForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!selectedItem) {
      navigate(STEP_PATHS.item);
      return;
    }

    const payload = {
      service: selectedService.title,
      room: selectedItem.name,
      date: checkoutForm.date,
      name: checkoutForm.name,
      phone: checkoutForm.phone,
      guests: checkoutForm.guests,
      notes: checkoutForm.notes,
      priceLabel: selectedItem.priceLabel,
    };

    openWhatsAppCheckout(buildWhatsappMessage(payload));
    setLastSubmission({
      ...payload,
      confirmationId: `SG-${Date.now().toString().slice(-6)}`,
    });
    navigate(STEP_PATHS.confirmation);
  };

  const handleRestart = () => {
    setSelectedServiceId('rooms');
    setSelectedItemId('');
    setCheckoutForm(initialForm);
    setLastSubmission(null);
    navigate(STEP_PATHS.home);
  };

  return (
    <div className="app-shell">
      <div className="app-backdrop" aria-hidden="true" />
      <header className="site-header">
        <div className="brand-lockup">
          <div className="brand-mark">
            <Sparkles size={18} />
          </div>
          <div>
            <p className="eyebrow">Source Garden Hotel</p>
            <h1>Fast booking and order flow</h1>
          </div>
        </div>
        <div className="header-actions">
          <a className="header-link" href="tel:+256774178738">
            <Phone size={16} />
            Call
          </a>
          <button
            type="button"
            className="header-link header-link--whatsapp"
            onClick={() =>
              openWhatsAppCheckout(
                buildWhatsappMessage({
                  service: 'Quick inquiry',
                  room: 'General assistance',
                  date: checkoutForm.date || 'Flexible',
                  name: checkoutForm.name || 'Guest',
                  phone: checkoutForm.phone || 'Not provided',
                  guests: checkoutForm.guests || '1',
                  notes: 'I need help choosing the best option at Source Garden.',
                  priceLabel: 'To be confirmed',
                }),
              )
            }
          >
            <MessageCircle size={16} />
            WhatsApp
          </button>
          <button type="button" className="header-link" onClick={() => navigate('/admin')}>
            <ShieldCheck size={16} />
            Staff Login
          </button>
        </div>
      </header>

      <main className="page-shell">
        <section className="hero-panel">
          <HeroSection
            onBookNow={() => handlePrimaryHomeAction('rooms')}
            onOrderNow={() => handlePrimaryHomeAction('dining')}
          />

          <div className="hero-pillar-grid" aria-label="Key services">
            {quickPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="hero-pillar-card">
                  <div className="hero-pillar-icon">
                    <Icon size={20} />
                  </div>
                  <h2>{pillar.title}</h2>
                  <p>{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="flow-panel">
          <div className="flow-header">
            <div>
              <p className="eyebrow">Guest Journey</p>
              <h2>HOME &gt; SERVICE SELECT &gt; ITEM SELECT &gt; CHECKOUT &gt; CONFIRMATION</h2>
            </div>
            {step !== 'home' && (
              <button
                type="button"
                className="back-link"
                onClick={() => {
                  if (step === 'service') goToStep('home');
                  if (step === 'item') goToStep('service');
                  if (step === 'checkout') goToStep('item');
                  if (step === 'confirmation') goToStep('checkout');
                }}
              >
                <ChevronLeft size={18} />
                Back
              </button>
            )}
          </div>

          <ProgressSteps currentStep={step} />

          {step === 'home' && (
            <div className="step-card">
              <div className="step-intro">
                <p>
                  Guests land on a direct booking and ordering page, while staff retain the full
                  hotel management system under the dedicated admin route.
                </p>
              </div>
              <div className="dual-cta-row">
                <button type="button" className="primary-cta" onClick={() => handlePrimaryHomeAction('rooms')}>
                  Book Now
                  <ArrowRight size={18} />
                </button>
                <button type="button" className="secondary-cta" onClick={() => handlePrimaryHomeAction('dining')}>
                  Order Now
                  <ArrowRight size={18} />
                </button>
              </div>
              <div className="quick-facts">
                <div>
                  <CalendarDays size={16} />
                  <span>Same-day requests supported</span>
                </div>
                <div>
                  <Clock3 size={16} />
                  <span>WhatsApp handoff in one tap</span>
                </div>
                <div>
                  <MapPin size={16} />
                  <span>Optimized for mobile guests in Uganda</span>
                </div>
              </div>
            </div>
          )}

          {step === 'service' && (
            <ServiceSelectionStep
              services={SERVICE_CATALOG}
              iconMap={SERVICE_ICONS}
              selectedServiceId={selectedServiceId}
              onSelect={handleServiceChange}
            />
          )}

          {step === 'item' && (
            <ItemSelectionStep
              service={selectedService}
              iconMap={SERVICE_ICONS}
              selectedItemId={selectedItemId}
              onSelect={handleItemSelect}
            />
          )}

          {step === 'checkout' && selectedItem && (
            <CheckoutStep
              service={selectedService}
              item={selectedItem}
              form={checkoutForm}
              onFieldChange={handleFieldChange}
              onSubmit={handleSubmit}
            />
          )}

          {step === 'confirmation' && lastSubmission && (
            <ConfirmationStep
              submission={lastSubmission}
              onRestart={handleRestart}
              onWhatsAppFollowUp={() => openWhatsAppCheckout(buildWhatsappMessage(lastSubmission))}
            />
          )}
        </section>
      </main>

      <nav className="mobile-step-nav" aria-label="Conversion steps">
        {STEP_SEQUENCE.map((stepName, index) => {
          const isActive = stepName === step;
          const isComplete = index < currentStepIndex;
          return (
            <button
              key={stepName}
              type="button"
              className={`mobile-step-chip${isActive ? ' is-active' : ''}${isComplete ? ' is-complete' : ''}`}
              onClick={() => goToStep(stepName)}
            >
              <span>{index + 1}</span>
              {stepName}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function AdminAppShell({ navigate }) {
  const ready = useLegacyAdminAssets(true);

  if (!ready) {
    return (
      <div className="admin-loader">
        <div className="admin-loader__card">
          <p className="eyebrow">Staff Access</p>
          <h2>Loading hotel management system</h2>
          <p>The guest site remains on `/` and the full HMS is available on `/admin`.</p>
          <button type="button" className="secondary-cta" onClick={() => navigate('/')}>
            Back to Guest Site
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <button type="button" className="admin-shell__return" onClick={() => navigate('/')}>
        <ChevronLeft size={16} />
        Guest Site
      </button>
      <Suspense
        fallback={
          <div className="admin-loader">
            <div className="admin-loader__card">
              <p className="eyebrow">Staff Access</p>
              <h2>Loading hotel management system</h2>
            </div>
          </div>
        }
      >
        <LegacyAdminApp />
      </Suspense>
    </div>
  );
}

function App() {
  const { pathname, navigate } = usePathNavigation();

  if (pathname === '/admin') {
    return <AdminAppShell navigate={navigate} />;
  }

  return <GuestApp pathname={pathname} navigate={navigate} />;
}

export default App;
