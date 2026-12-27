export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 20, max: 2000 },
};

export const PROPOSAL_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  company: { max: 150 },
  teamSize: { max: 100 },
  workshopOfInterest: { max: 120 },
  budgetRange: { max: 120 },
  message: { max: 2000 },
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(formData) {
  const values = {
    name: formData.name.trim(),
    email: formData.email.trim(),
    message: formData.message.trim(),
  };

  if (values.name.length < CONTACT_LIMITS.name.min) {
    return { error: 'Please enter a name with at least 2 characters.' };
  }

  if (values.name.length > CONTACT_LIMITS.name.max) {
    return { error: 'Name must be 100 characters or fewer.' };
  }

  if (values.email.length > CONTACT_LIMITS.email.max || !EMAIL_PATTERN.test(values.email)) {
    return { error: 'Please enter a valid email address.' };
  }

  if (values.message.length < CONTACT_LIMITS.message.min) {
    return { error: 'Please enter a message with at least 20 characters.' };
  }

  if (values.message.length > CONTACT_LIMITS.message.max) {
    return { error: 'Message must be 2,000 characters or fewer.' };
  }

  return { values };
}

export function validateProposalForm(formData) {
  const values = Object.fromEntries(
    Object.keys(PROPOSAL_LIMITS).map((key) => [key, typeof formData[key] === 'string' ? formData[key].trim() : ''])
  );

  if (values.name.length < PROPOSAL_LIMITS.name.min) {
    return { error: 'Please enter a name with at least 2 characters.' };
  }

  if (values.name.length > PROPOSAL_LIMITS.name.max) {
    return { error: 'Name must be 100 characters or fewer.' };
  }

  if (values.email.length > PROPOSAL_LIMITS.email.max || !EMAIL_PATTERN.test(values.email)) {
    return { error: 'Please enter a valid work email address.' };
  }

  if (!values.company) {
    return { error: 'Please enter your company.' };
  }

  if (values.company.length > PROPOSAL_LIMITS.company.max) {
    return { error: 'Company must be 150 characters or fewer.' };
  }

  if (!values.teamSize) {
    return { error: 'Please enter your team size.' };
  }

  if (values.teamSize.length > PROPOSAL_LIMITS.teamSize.max) {
    return { error: 'Team size must be 100 characters or fewer.' };
  }

  if (values.workshopOfInterest.length > PROPOSAL_LIMITS.workshopOfInterest.max) {
    return { error: 'Workshop of interest must be 120 characters or fewer.' };
  }

  if (values.budgetRange.length > PROPOSAL_LIMITS.budgetRange.max) {
    return { error: 'Budget range must be 120 characters or fewer.' };
  }

  if (values.message.length > PROPOSAL_LIMITS.message.max) {
    return { error: 'Message must be 2,000 characters or fewer.' };
  }

  return { values };
}