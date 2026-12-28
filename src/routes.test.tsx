import { afterEach, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';

afterEach(() => vi.unstubAllGlobals());

it.each([
  ['/admin', 'Admin Dashboard'],
  ['/vendor/', 'Vendor Portal'],
  ['/#/admin', 'Admin Dashboard'],
  ['/forgot-password', 'Forgot Password?'],
  ['/login', 'Welcome Back'],
  ['/register/', 'Create Your Account'],
])('opens the correct signed-out form at %s', (path, title) => {
  vi.stubGlobal('window', { location: new URL(path, 'http://localhost') });
  vi.stubGlobal('localStorage', { getItem: () => null });
  vi.stubGlobal('sessionStorage', { getItem: () => null });
  const html = renderToStaticMarkup(<App />);
  expect(html).toContain(title);
  expect(html).toContain('name="email"');
  if (path === '/forgot-password') {
    expect(html).toContain('auth-card');
    expect(html).toContain('Send Reset Link');
    expect(html).toContain('Back to sign in');
    expect(html).not.toContain('name="password"');
  } else {
    expect(html).toContain('name="password"');
  }
  expect(html.includes('name="password_confirmation"')).toBe(path.startsWith('/register'));
});

it.each([
  ['/', 'Shop the Collection'],
  ['/shop', 'Filter By'],
  ['/latest-arrivals', 'Latest Arrivals'],
  ['/categories', 'Categories'],
  ['/checkout', 'Sign in to continue to checkout'],
  ['/account/orders', 'Sign in to view your account'],
])('renders the live storefront route %s without seeded prices', (path, label) => {
  vi.stubGlobal('window', { location: new URL(path, 'http://localhost') });
  vi.stubGlobal('localStorage', { getItem: () => null });
  vi.stubGlobal('sessionStorage', { getItem: () => null });
  const html = renderToStaticMarkup(<App />);
  expect(html).toContain(label);
  expect(html).not.toContain('product-card');
});

it.each([
  ['/shipping-policy', 'Shipping Policy'],
  ['/privacy-policy', 'Privacy Policy'],
  ['/returns-and-refunds', 'Returns &amp; Refunds'],
  ['/terms-and-conditions', 'Terms &amp; Conditions'],
])('shows the public policy and footer link at %s', (path, title) => {
  vi.stubGlobal('window', { location: new URL(path, 'https://fauiexcart.com') });
  vi.stubGlobal('localStorage', { getItem: () => null });
  vi.stubGlobal('sessionStorage', { getItem: () => null });
  const html = renderToStaticMarkup(<App />);
  expect(html).toContain('>' + title + '</h1>');
  expect(html).toContain('href="' + path + '"');
  expect(html).toContain('Plot No-83, Sector-17, Vashi, NaviMumbai, Sanpada, Thane, Thane, Maharashtra, India, 400703');
});
