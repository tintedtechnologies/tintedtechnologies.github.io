import ui from './HomeSections.module.css';

function PricingModal({ isOpen, onClose, onPrefillMessage, onScrollToContact }) {
  if (!isOpen) {
    return null;
  }

  const handlePrefillAndContact = (message) => {
    onClose();
    onPrefillMessage(message);
    onScrollToContact();
  };

  return (
    <div onClick={onClose} className={ui.modalOverlay}>
      <div onClick={(e) => e.stopPropagation()} className={`${ui.modalPanel} ${ui.pricingPanel}`}>
        <div className={`${ui.modalHeader} ${ui.mbSmall}`}>
          <h2 className={ui.modalTitle}>
            Training Packages & Pricing
          </h2>
          <button onClick={onClose} className={ui.closeButton}>
            ✕
          </button>
        </div>
        <p className={ui.pricingIntro}>
          Structured training engagement models for organizations.
          <br />
          Custom scopes available upon request.
        </p>

        <p className={`${ui.pricingLabel} ${ui.mbMedium}`}>For Organizations</p>
        <div className={ui.orgCardsGrid}>
          <div className={`${ui.pricingCard} ${ui.orgPricingCard}`}>
            <h3 className={ui.pricingTitle}>Half-Day Technical Workshop</h3>
            <p className={`${ui.pricingText} ${ui.orgPricingText}`}>
              Focused team training on cloud, AI, or automation foundations with practical exercises and role-aligned outcomes.
            </p>
            <button
              onClick={() => {
                handlePrefillAndContact(
                  'I am interested in the Half-Day Technical Workshop for my organization.\n\nTeam size:\nPrimary focus area:\nDesired outcomes:\nTimeline:\nBudget range:\n\nPlease email me more details and next steps.'
                );
              }}
              className={ui.smallAction}
            >
              Email for Details
            </button>
          </div>
          <div className={`${ui.pricingCard} ${ui.orgPricingCard}`}>
            <h3 className={ui.pricingTitle}>Full-Day Technical Workshop</h3>
            <p className={`${ui.pricingText} ${ui.orgPricingText}`}>
              End-to-end capability sessions for teams, including strategy, implementation guidance, and hands-on delivery plans.
            </p>
            <button
              onClick={() => {
                handlePrefillAndContact(
                  'I am interested in the Full-Day Technical Workshop for my organization.\n\nTeam size:\nPrimary focus area:\nDesired outcomes:\nTimeline:\nBudget range:\n\nPlease email me more details and next steps.'
                );
              }}
              className={ui.smallAction}
            >
              Email for Details
            </button>
          </div>
        </div>

        <div className={ui.ctaRowCenter}>
          <button
            onClick={() => {
              onClose();
              onScrollToContact();
            }}
            className={`${ui.gradientButton} ${ui.wideAction}`}
          >
            Schedule Scoping Call →
          </button>
        </div>
      </div>
    </div>
  );
}

export default PricingModal;
