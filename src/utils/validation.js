const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const initialContactValues = {
  fullName: '',
  email: '',
  company: '',
  jobTitle: '',
  service: '',
  description: '',
};

/** Returns an object of field → error message; empty when valid. */
export function validateContact(values) {
  const errors = {};
  const v = (k) => values[k].trim();

  if (!v('fullName')) errors.fullName = 'Please enter your full name.';
  else if (v('fullName').length < 2) errors.fullName = 'Name looks too short.';

  if (!v('email')) errors.email = 'Please enter your business email.';
  else if (!EMAIL_RE.test(v('email'))) errors.email = 'Please enter a valid email address.';

  if (!v('company')) errors.company = 'Please enter your company name.';

  if (!v('jobTitle')) errors.jobTitle = 'Please enter your job title.';

  if (!v('service')) errors.service = 'Please choose the service you are interested in.';

  if (!v('description')) errors.description = 'Please tell us a little about your project.';
  else if (v('description').length < 20) errors.description = 'Please add a bit more detail (at least 20 characters).';
  else if (v('description').length > 2000) errors.description = 'Please keep it under 2,000 characters.';

  return errors;
}
