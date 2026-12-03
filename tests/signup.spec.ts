import { expect, test } from '@playwright/test';
import { BrowserStorage } from './pages/BrowserStorage';
import { SignUpPage, type SignUpData } from './pages/SignUpPage';
import { WelcomePage } from './pages/WelcomePage';

// DEMO-14: end-to-end tests for DEMO-13. Criteria and strings from docs/plans/DEMO-13.md.
// AC-9 (session expiry) is out of scope (DEMO-15) and not tested here.

const USERS_KEY = 'demoPortal.users';
const SESSION_KEY = 'demoPortal.session';

const ana: SignUpData = {
  firstName: 'Ana',
  email: 'ana.popescu@example.test',
  password: 'Demo-2026!',
};

let signUp: SignUpPage;
let welcome: WelcomePage;
let storage: BrowserStorage;

test.beforeEach(async ({ page }) => {
  signUp = new SignUpPage(page);
  welcome = new WelcomePage(page);
  storage = new BrowserStorage(page);

  // Every test starts signed out with no registered accounts.
  await signUp.open();
  await storage.clear();
  await page.reload();
});

test.describe('Sign up', () => {
  test('AC-1: shows first name, email and password fields and a "Create account" button', async () => {
    await expect(signUp.firstNameInput).toBeVisible();
    await expect(signUp.emailInput).toBeVisible();
    await expect(signUp.passwordInput).toBeVisible();
    await expect(signUp.submitButton).toBeVisible();
    await expect(signUp.submitButton).toHaveText('Create account');
  });

  test('AC-2: valid input signs the user in and lands on /welcome with "Welcome, Ana"', async ({
    page,
  }) => {
    await signUp.signUp(ana);

    await expect(page).toHaveURL('/welcome');
    await expect(welcome.heading('Welcome, Ana')).toBeVisible();
  });

  test('AC-3: stores the account under demoPortal.users and the session under demoPortal.session', async ({
    page,
  }) => {
    await signUp.signUp(ana);
    await expect(page).toHaveURL('/welcome');

    await expect
      .poll(() => storage.readJson(USERS_KEY))
      .toEqual([expect.objectContaining({ firstName: ana.firstName, email: ana.email })]);
    await expect.poll(() => storage.read(SESSION_KEY)).not.toBeNull();
  });

  test('AC-3: the password is not stored in plain text', async ({ page }) => {
    await signUp.signUp(ana);
    await expect(page).toHaveURL('/welcome');

    await expect.poll(() => storage.read(USERS_KEY)).not.toContain(ana.password);
  });

  test('AC-4: shows an error when the email is already registered', async ({ page }) => {
    await signUp.signUp(ana);
    await expect(page).toHaveURL('/welcome');
    await welcome.signOut();
    await expect(page).toHaveURL('/signup');

    await signUp.signUp(ana);

    await expect(signUp.alert).toHaveText('An account with this email already exists.');
    await expect(page).toHaveURL('/signup');
    await expect.poll(() => storage.readJson(USERS_KEY)).toHaveLength(1);
    await expect.poll(() => storage.read(SESSION_KEY)).toBeNull();
  });

  test('AC-4: a new email shows no duplicate-email error', async ({ page }) => {
    await signUp.signUp(ana);

    await expect(page).toHaveURL('/welcome');
    await expect(signUp.alert).toHaveCount(0);
  });
});

test.describe('Validation on submit', () => {
  test('AC-5a: an empty first name shows "Enter your first name"', async ({ page }) => {
    await signUp.signUp({ ...ana, firstName: '' });

    await expect(signUp.firstNameInput).toHaveAccessibleDescription('Enter your first name');
    await expect(page).toHaveURL('/signup');
    await expect.poll(() => storage.read(USERS_KEY)).toBeNull();
  });

  test('AC-5b: an empty email shows "Enter your email address"', async ({ page }) => {
    await signUp.signUp({ ...ana, email: '' });

    await expect(signUp.emailInput).toHaveAccessibleDescription('Enter your email address');
    await expect(page).toHaveURL('/signup');
    await expect.poll(() => storage.read(USERS_KEY)).toBeNull();
  });

  test('AC-5c: a malformed email shows "Enter a valid email address"', async ({ page }) => {
    await signUp.signUp({ ...ana, email: 'ana.popescu' });

    await expect(signUp.emailInput).toHaveAccessibleDescription('Enter a valid email address');
    await expect(page).toHaveURL('/signup');
    await expect.poll(() => storage.read(USERS_KEY)).toBeNull();
  });

  test('AC-5d: a password shorter than 8 characters shows "Use at least 8 characters"', async ({
    page,
  }) => {
    await signUp.signUp({ ...ana, password: 'Demo-20' });

    await expect(signUp.passwordInput).toHaveAccessibleDescription('Use at least 8 characters');
    await expect(page).toHaveURL('/signup');
    await expect.poll(() => storage.read(USERS_KEY)).toBeNull();
  });

  test('AC-5d: a password of exactly 8 characters is accepted', async ({ page }) => {
    await signUp.signUp({ ...ana, password: 'Demo-202' });

    await expect(page).toHaveURL('/welcome');
    await expect(welcome.heading('Welcome, Ana')).toBeVisible();
  });

  test('AC-5: an empty form shows every field error at once', async ({ page }) => {
    await signUp.submit();

    await expect(signUp.firstNameInput).toHaveAccessibleDescription('Enter your first name');
    await expect(signUp.emailInput).toHaveAccessibleDescription('Enter your email address');
    await expect(signUp.passwordInput).toHaveAccessibleDescription('Use at least 8 characters');
    await expect(page).toHaveURL('/signup');
  });
});

test.describe('Session', () => {
  test('AC-6: the session survives a page reload', async ({ page }) => {
    await signUp.signUp(ana);
    await expect(page).toHaveURL('/welcome');

    await page.reload();

    await expect(page).toHaveURL('/welcome');
    await expect(welcome.heading('Welcome, Ana')).toBeVisible();
  });

  test('AC-7: opening /welcome without a session redirects to /signup', async ({ page }) => {
    await welcome.open();

    await expect(page).toHaveURL('/signup');
    await expect(signUp.submitButton).toBeVisible();
  });

  test('AC-8: "Sign out" clears the session and returns to /signup; the account stays registered', async ({
    page,
  }) => {
    await signUp.signUp(ana);
    await expect(page).toHaveURL('/welcome');

    await welcome.signOut();

    await expect(page).toHaveURL('/signup');
    await expect.poll(() => storage.read(SESSION_KEY)).toBeNull();
    await expect
      .poll(() => storage.readJson(USERS_KEY))
      .toEqual([expect.objectContaining({ email: ana.email })]);
  });

  test('AC-8: after signing out, /welcome redirects to /signup', async ({ page }) => {
    await signUp.signUp(ana);
    await expect(page).toHaveURL('/welcome');
    await welcome.signOut();
    await expect(page).toHaveURL('/signup');

    await welcome.open();

    await expect(page).toHaveURL('/signup');
  });
});
