const SESSION_KEY = 'alpha_trader_session';

export interface UserSession {
  email: string;
  name: string;
  avatar: string;
  role: string;
}

const DEMO_USER: UserSession = {
  email: 'traderalpha@example.com',
  name: 'Trader Alpha',
  avatar: '',
  role: 'Premium',
};

const MOCK_CREDENTIALS = {
  email: 'traderalpha@example.com',
  password: 'alpha1234',
};

export function login(email: string, password: string): { ok: boolean; error?: string } {
  if (!email) return { ok: false, error: 'กรุณากรอก Email' };
  if (!password || password.length < 6) return { ok: false, error: 'Password ต้องมีอย่างน้อย 6 ตัวอักษร' };
  if (email !== MOCK_CREDENTIALS.email || password !== MOCK_CREDENTIALS.password) {
    return { ok: false, error: 'Email หรือ Password ไม่ถูกต้อง' };
  }
  if (typeof window !== 'undefined') {
    localStorage.setItem(SESSION_KEY, JSON.stringify(DEMO_USER));
  }
  return { ok: true };
}

export function demoLogin(): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(SESSION_KEY, JSON.stringify(DEMO_USER));
  }
}

export function logout(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(SESSION_KEY);
  }
}

export function getSession(): UserSession | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try { return JSON.parse(raw) as UserSession; } catch { return null; }
}

export function isAuthenticated(): boolean {
  return getSession() !== null;
}
