// The only module that reads or writes browser storage (dev-standards rule 8).

export const USERS_KEY = 'demoPortal.users';
export const SESSION_KEY = 'demoPortal.session';

export interface StoredUser {
  firstName: string;
  email: string;
  passwordHash: string;
}

export interface Session {
  email: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isStoredUser(value: unknown): value is StoredUser {
  return (
    isRecord(value) &&
    typeof value.firstName === 'string' &&
    typeof value.email === 'string' &&
    typeof value.passwordHash === 'string'
  );
}

function isSession(value: unknown): value is Session {
  return isRecord(value) && typeof value.email === 'string';
}

/** Parses a stored JSON value. Missing or unreadable values are treated as empty. */
function readJson(key: string): unknown {
  const raw = localStorage.getItem(key);
  if (raw === null) {
    return null;
  }
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return null;
  }
}

export function readUsers(): StoredUser[] {
  const value = readJson(USERS_KEY);
  return Array.isArray(value) ? value.filter(isStoredUser) : [];
}

export function addUser(user: StoredUser): void {
  localStorage.setItem(USERS_KEY, JSON.stringify([...readUsers(), user]));
}

export function readSession(): Session | null {
  const value = readJson(SESSION_KEY);
  return isSession(value) ? value : null;
}

export function writeSession(session: Session): void {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}
