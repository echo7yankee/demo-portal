export interface SignUpInput {
  firstName: string;
  email: string;
  password: string;
}

export type SignUpField = keyof SignUpInput;

export type SignUpErrors = Partial<Record<SignUpField, string>>;

export const MIN_PASSWORD_LENGTH = 8;

// "Malformed" means not shaped like something@something.something (plan, assumption 3).
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validates on submit and returns every field's error at once (AC-5). */
export function validateSignUp(input: SignUpInput): SignUpErrors {
  const errors: SignUpErrors = {};
  const firstName = input.firstName.trim();
  const email = input.email.trim();

  if (firstName === '') {
    errors.firstName = 'Enter your first name';
  }

  if (email === '') {
    errors.email = 'Enter your email address';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address';
  }

  if (input.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = 'Use at least 8 characters';
  }

  return errors;
}
