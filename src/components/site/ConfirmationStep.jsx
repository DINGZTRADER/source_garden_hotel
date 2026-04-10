import React from 'react';
import { CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';

function ConfirmationStep({ submission, onRestart, onWhatsAppFollowUp }) {
  return (
    <div className="step-card confirmation-card">
      <div className="confirmation-card__badge">
        <CheckCircle2 size={42} />
      </div>
      <p className="eyebrow">Request sent</p>
      <h3>Your request is ready for Source Garden follow-up.</h3>
      <p className="confirmation-copy">
        Use the WhatsApp button again if you want to continue the conversation immediately from this
        confirmation screen.
      </p>

      <div className="confirmation-summary">
        <div>
          <span>Reference</span>
          <strong>{submission.confirmationId}</strong>
        </div>
        <div>
          <span>Selection</span>
          <strong>{submission.room}</strong>
        </div>
        <div>
          <span>Date</span>
          <strong>{submission.date}</strong>
        </div>
        <div>
          <span>Name</span>
          <strong>{submission.name}</strong>
        </div>
      </div>

      <div className="dual-cta-row">
        <button type="button" className="primary-cta" onClick={onWhatsAppFollowUp}>
          Open WhatsApp Follow-Up
          <MessageCircle size={18} />
        </button>
        <button type="button" className="secondary-cta" onClick={onRestart}>
          Start New Request
          <RotateCcw size={18} />
        </button>
      </div>
    </div>
  );
}

export default ConfirmationStep;
