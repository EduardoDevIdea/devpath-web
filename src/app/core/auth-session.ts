import { AuthResponse } from './models/api.models';

export const AUTH_STORAGE_KEY = 'devpath_auth_session';

export function isSessionValid(session: AuthResponse | null): session is AuthResponse {
  if (!session || !session.token) return false;
  if (!session.expiracao) return true;
  const expiration = new Date(session.expiracao).getTime();
  return Number.isNaN(expiration) || expiration > Date.now();
}

export function readStoredSession(): AuthResponse | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthResponse;
    if (!isSessionValid(parsed)) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return null;
  }
}

export function writeStoredSession(session: AuthResponse | null): void {
  if (!session) {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    return;
  }
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
}
