import { messages } from '../messages';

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
    errors.firstName = messages.signUp.firstNameRequired;
  }

  if (email === '') {
    errors.email = messages.signUp.emailRequired;
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = messages.signUp.emailInvalid;
  }

  if (input.password.length < MIN_PASSWORD_LENGTH) {
    errors.password = messages.signUp.passwordTooShort;
  }

  return errors;
}
