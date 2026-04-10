import React from 'react';
import { ArrowRight } from 'lucide-react';

function ServiceSelectionStep({ services, iconMap, selectedServiceId, onSelect }) {
  return (
    <div className="step-card">
      <div className="step-intro">
        <p>Select the guest need first. Each route narrows the choices and keeps checkout linear.</p>
      </div>
      <div className="service-grid">
        {services.map((service) => {
          const Icon = iconMap[service.id];
          const selectedClass = service.id === selectedServiceId ? ' is-selected' : '';
          return (
            <article key={service.id} className={`service-card${selectedClass}`}>
              <div className="service-card__header">
                <div className="service-card__icon">
                  <Icon size={22} />
                </div>
                <div>
                  <p className="eyebrow">{service.eyebrow}</p>
                  <h3>{service.title}</h3>
                </div>
              </div>
              <p>{service.description}</p>
              <button type="button" className="card-cta" onClick={() => onSelect(service.id)}>
                {service.cta}
                <ArrowRight size={18} />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}

export default ServiceSelectionStep;
