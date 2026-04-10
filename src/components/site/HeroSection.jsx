import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

function HeroSection({ onBookNow, onOrderNow }) {
  return (
    <div className="hero-card">
      <p className="eyebrow">Conversion-first hospitality flow</p>
      <h2>Book rooms, order food, or request an event in under a minute.</h2>
      <p className="hero-copy">
        Source Garden now starts with direct guest actions instead of an internal dashboard. The
        primary path is simple: select a service, pick an option, confirm details, then continue on
        WhatsApp for fast response.
      </p>

      <div className="hero-actions">
        <button type="button" className="primary-cta" onClick={onBookNow}>
          Book Now
          <ArrowRight size={18} />
        </button>
        <button type="button" className="secondary-cta" onClick={onOrderNow}>
          Order Now
          <MessageCircle size={18} />
        </button>
      </div>
    </div>
  );
}

export default HeroSection;
