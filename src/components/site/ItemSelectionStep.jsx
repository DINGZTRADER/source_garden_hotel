import React from 'react';
import { ArrowRight } from 'lucide-react';

function ItemSelectionStep({ service, iconMap, selectedItemId, onSelect }) {
  const Icon = iconMap[service.id];

  return (
    <div className="step-card">
      <div className="step-intro">
        <div className="step-intro__title">
          <div className="service-card__icon">
            <Icon size={20} />
          </div>
          <div>
            <p className="eyebrow">{service.eyebrow}</p>
            <h3>{service.title}</h3>
          </div>
        </div>
        <p>{service.description}</p>
      </div>

      <div className="item-grid">
        {service.items.map((item) => (
          <article
            key={item.id}
            className={`item-card${item.id === selectedItemId ? ' is-selected' : ''}`}
          >
            <div className="item-card__meta">
              <h4>{item.name}</h4>
              <p>{item.summary}</p>
            </div>
            <div className="item-card__footer">
              <div>
                <strong>{item.priceLabel}</strong>
                <span>{item.supportLabel}</span>
              </div>
              <button type="button" className="card-cta" onClick={() => onSelect(item.id)}>
                Continue
                <ArrowRight size={18} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default ItemSelectionStep;
