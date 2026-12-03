import {
  addUser,
  clearSession,
  readSession,
  readUsers,
  writeSession,
  type StoredUser,
} from './storage';
import type { SignUpInput } from './validation';

export const DUPLICATE_EMAIL_MESSAGE = 'An account with this email already exists.';

export type SignUpResult = { ok: true } | { ok: false; error: string };

function normaliseEmail(email: string): string {
  return email.trim().toLowerCase();
}

function findUser(email: string): StoredUser | undefined {
  const wanted = normaliseEmail(email);
  return readUsers().find((user) => normaliseEmail(user.email) === wanted);
}

/** SHA-256 hex digest via Web Crypto. Demo only: no backend (plan, assumption 7). */
async function hashPassword(password: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(password));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Registers the account and signs the user in. Expects input that passed validation. */
export async function signUp(input: SignUpInput): Promise<SignUpResult> {
  if (findUser(input.email)) {
    return { ok: false, error: DUPLICATE_EMAIL_MESSAGE };
  }

  const email = input.email.trim();
  addUser({
    firstName: input.firstName.trim(),
    email,
    passwordHash: await hashPassword(input.password),
  });
  writeSession({ email });
  return { ok: true };
}

/** Ends the session. The account stays registered (AC-8). */
export function signOut(): void {
  clearSession();
}

/** The signed-in user, or null when there is no valid session. */
export function currentUser(): StoredUser | null {
  const session = readSession();
  return session ? (findUser(session.email) ?? null) : null;
}
