import React, { useMemo, useState } from 'react';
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
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import HeroSection from './components/site/HeroSection';
import ProgressSteps from './components/site/ProgressSteps';
import ServiceSelectionStep from './components/site/ServiceSelectionStep';
import ItemSelectionStep from './components/site/ItemSelectionStep';
import CheckoutStep from './components/site/CheckoutStep';
import ConfirmationStep from './components/site/ConfirmationStep';
import { SERVICE_CATALOG, SERVICE_ICONS, STEP_SEQUENCE } from './data/serviceCatalog';
import { buildWhatsappMessage, openWhatsAppCheckout } from './lib/whatsapp';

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

function App() {
  const [step, setStep] = useState('home');
  const [selectedServiceId, setSelectedServiceId] = useState('rooms');
  const [selectedItemId, setSelectedItemId] = useState('');
  const [checkoutForm, setCheckoutForm] = useState(initialForm);
  const [lastSubmission, setLastSubmission] = useState(null);

  const selectedService = useMemo(
    () => SERVICE_CATALOG.find((service) => service.id === selectedServiceId) ?? SERVICE_CATALOG[0],
    [selectedServiceId],
  );

  const selectedItem = useMemo(
    () => selectedService.items.find((item) => item.id === selectedItemId) ?? null,
    [selectedItemId, selectedService],
  );

  const currentStepIndex = STEP_SEQUENCE.indexOf(step);

  const goToStep = (nextStep) => {
    if (nextStep === 'item' && !selectedService) {
      setStep('service');
      return;
    }

    if (nextStep === 'checkout' && !selectedItem) {
      setStep('item');
      return;
    }

    if (nextStep === 'confirmation' && !lastSubmission) {
      setStep('checkout');
      return;
    }

    setStep(nextStep);
  };

  const handlePrimaryHomeAction = (serviceId) => {
    setSelectedServiceId(serviceId);
    setSelectedItemId('');
    setStep('service');
  };

  const handleServiceChange = (serviceId) => {
    setSelectedServiceId(serviceId);
    setSelectedItemId('');
    setCheckoutForm((previous) => ({
      ...previous,
      guests: serviceId === 'events' ? '40' : previous.guests,
    }));
    setStep('item');
  };

  const handleItemSelect = (itemId) => {
    setSelectedItemId(itemId);
    setStep('checkout');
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
      setStep('item');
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

    const message = buildWhatsappMessage(payload);
    openWhatsAppCheckout(message);
    setLastSubmission({
      ...payload,
      confirmationId: `SG-${Date.now().toString().slice(-6)}`,
    });
    setStep('confirmation');
  };

  const handleRestart = () => {
    setSelectedServiceId('rooms');
    setSelectedItemId('');
    setCheckoutForm(initialForm);
    setLastSubmission(null);
    setStep('home');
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
                  The previous live site opened as an internal hotel system. This public flow now
                  pushes guests directly into the next conversion step with large CTAs and no login
                  wall.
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

export default App;
