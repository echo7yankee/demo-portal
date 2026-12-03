// User-facing messages. Strings are copied exactly from docs/plans/DEMO-13.md.

export const messages = {
  signUp: {
    firstNameRequired: 'Enter your first name',
    emailRequired: 'Enter your email address',
    emailInvalid: 'Enter a valid email address',
    passwordTooShort: 'Use at least 8 characters',
    emailAlreadyRegistered: 'An account with this email already exists.',
  },
} as const;
