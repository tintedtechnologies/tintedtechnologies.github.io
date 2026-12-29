import ui from './HomeSections.module.css';
import { PROPOSAL_LIMITS } from '../../utils/contactValidation';

function HomeContactSection({ formData, isSubmitting, submitStatus, onChange, onSubmit }) {
  return (
    <section id="contact" className={`${ui.sectionBase} ${ui.contactSection} ${ui.onCream}`}>
      <div className={ui.contactInner}>
        <div className={ui.contactCopy}>
          <h2 className={`${ui.sectionTitle} ${ui.contactTitle}`}>
            Let&apos;s plan your training
          </h2>
          <p className={ui.contactIntro}>
            Tell us about your team, what you want them to learn and when. We&apos;ll reply by email.
          </p>
          <h3 className={ui.nextStepsTitle}>What happens next</h3>
          <ol className={ui.nextStepsList}>
            <li>We review your request.</li>
            <li>We schedule a scoping call.</li>
            <li>You receive a written proposal.</li>
          </ol>
        </div>

        <form onSubmit={onSubmit} className={ui.contactForm}>
          <div className={ui.formGrid}>
            <div className={ui.formField}>
              <label className={ui.formLabel} htmlFor="contact-name">Name <span aria-hidden="true">*</span></label>
              <input id="contact-name" type="text" name="name" value={formData.name} onChange={onChange} required minLength={PROPOSAL_LIMITS.name.min} maxLength={PROPOSAL_LIMITS.name.max} autoComplete="name" className={ui.formInput} />
            </div>

            <div className={ui.formField}>
              <label className={ui.formLabel} htmlFor="contact-email">Work email <span aria-hidden="true">*</span></label>
              <input id="contact-email" type="email" name="email" value={formData.email} onChange={onChange} required maxLength={PROPOSAL_LIMITS.email.max} autoComplete="email" className={ui.formInput} />
            </div>

            <div className={ui.formField}>
              <label className={ui.formLabel} htmlFor="contact-company">Company <span aria-hidden="true">*</span></label>
              <input id="contact-company" type="text" name="company" value={formData.company} onChange={onChange} required maxLength={PROPOSAL_LIMITS.company.max} autoComplete="organization" className={ui.formInput} />
            </div>

            <div className={ui.formField}>
              <label className={ui.formLabel} htmlFor="contact-team-size">Team size <span aria-hidden="true">*</span></label>
              <select id="contact-team-size" name="teamSize" value={formData.teamSize} onChange={onChange} required className={ui.formInput}>
                <option value="">Select team size</option>
                <option>1 to 10</option>
                <option>11 to 25</option>
                <option>26 to 50</option>
                <option>More than 50</option>
              </select>
            </div>

            <div className={ui.formField}>
              <label className={ui.formLabel} htmlFor="contact-workshop">Workshop of interest</label>
              <select id="contact-workshop" name="workshopOfInterest" value={formData.workshopOfInterest} onChange={onChange} className={ui.formInput}>
                <option value="">Select a workshop</option>
                <option>Getting Started with Copilot</option>
                <option>Build AI Agents with Microsoft Foundry</option>
                <option>Azure App Service and PaaS</option>
                <option>Not sure yet</option>
              </select>
            </div>

            <div className={ui.formField}>
              <label className={ui.formLabel} htmlFor="contact-budget">Budget range</label>
              <select id="contact-budget" name="budgetRange" value={formData.budgetRange} onChange={onChange} className={ui.formInput}>
                <option value="">Select a range</option>
                <option>Under $2,500</option>
                <option>$2,500 to $5,000</option>
                <option>$5,000 to $10,000</option>
                <option>More than $10,000</option>
                <option>Not sure yet</option>
              </select>
            </div>

            <div className={`${ui.formField} ${ui.formFieldWide}`}>
              <label className={ui.formLabel} htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" value={formData.message} onChange={onChange} maxLength={PROPOSAL_LIMITS.message.max} rows="4" className={ui.formTextarea} />
            </div>
          </div>

          <button
            type="submit"
            className={`${ui.gradientButton} ${ui.submitButton}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Sending…' : 'Send my request'}
          </button>

          <p className={ui.formNote}>No obligation. We&apos;ll reply by email.</p>

          <div
            className={`${ui.formStatus} ${submitStatus?.type === 'error' ? ui.formStatusError : ''}`}
            role="status"
            aria-live="polite"
          >
            {submitStatus?.message || ''}
          </div>
        </form>
      </div>
    </section>
  );
}

export default HomeContactSection;
