import React from 'react';
import { Check } from 'lucide-react';
import { STEP_SEQUENCE } from '../../data/serviceCatalog';

function formatLabel(step) {
  if (step === 'home') return 'Home';
  if (step === 'service') return 'Service Select';
  if (step === 'item') return 'Item Select';
  if (step === 'checkout') return 'Checkout';
  return 'Confirmation';
}

function ProgressSteps({ currentStep }) {
  const activeIndex = STEP_SEQUENCE.indexOf(currentStep);

  return (
    <ol className="progress-steps">
      {STEP_SEQUENCE.map((step, index) => {
        const isActive = step === currentStep;
        const isComplete = index < activeIndex;
        return (
          <li
            key={step}
            className={`progress-step${isActive ? ' is-active' : ''}${isComplete ? ' is-complete' : ''}`}
          >
            <span className="progress-step__badge">{isComplete ? <Check size={14} /> : index + 1}</span>
            <span className="progress-step__label">{formatLabel(step)}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default ProgressSteps;
