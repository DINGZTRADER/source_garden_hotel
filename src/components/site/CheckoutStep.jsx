import React from 'react';
import { CalendarDays, Clock3, MessageCircle, User } from 'lucide-react';

function CheckoutStep({ service, item, form, onFieldChange, onSubmit }) {
  const dateLabel = service.id === 'dining' ? 'Reservation date' : 'Preferred date';

  return (
    <div className="checkout-layout">
      <section className="step-card">
        <div className="step-intro">
          <p>Complete the last details before WhatsApp handoff.</p>
          <h3>{item.name}</h3>
        </div>

        <form className="checkout-form" onSubmit={onSubmit}>
          <label>
            <span>
              <User size={16} />
              Full name
            </span>
            <input
              type="text"
              value={form.name}
              onChange={(event) => onFieldChange('name', event.target.value)}
              placeholder="Your name"
              required
            />
          </label>

          <label>
            <span>
              <MessageCircle size={16} />
              Phone number
            </span>
            <input
              type="tel"
              value={form.phone}
              onChange={(event) => onFieldChange('phone', event.target.value)}
              placeholder="+256..."
              required
            />
          </label>

          <div className="checkout-form__row">
            <label>
              <span>
                <CalendarDays size={16} />
                {dateLabel}
              </span>
              <input
                type="date"
                value={form.date}
                min={new Date().toISOString().split('T')[0]}
                onChange={(event) => onFieldChange('date', event.target.value)}
                required
              />
            </label>

            <label>
              <span>
                <Clock3 size={16} />
                Guests
              </span>
              <input
                type="number"
                min="1"
                value={form.guests}
                onChange={(event) => onFieldChange('guests', event.target.value)}
                required
              />
            </label>
          </div>

          <label>
            <span>Notes</span>
            <textarea
              rows="4"
              value={form.notes}
              onChange={(event) => onFieldChange('notes', event.target.value)}
              placeholder="Add arrival time, food preference, or event notes."
            />
          </label>

          <button type="submit" className="primary-cta primary-cta--full">
            Send to WhatsApp Checkout
          </button>
        </form>
      </section>

      <aside className="summary-card">
        <p className="eyebrow">Selected offer</p>
        <h3>{service.title}</h3>
        <div className="summary-card__block">
          <strong>{item.name}</strong>
          <span>{item.summary}</span>
        </div>
        <div className="summary-card__block">
          <strong>{item.priceLabel}</strong>
          <span>{item.supportLabel}</span>
        </div>
        <div className="summary-card__alert">
          WhatsApp checkout reduces drop-off by sending a complete request instead of an empty chat.
        </div>
      </aside>
    </div>
  );
}

export default CheckoutStep;
