import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ApiResponse,
  AuthResponse,
  LoginRequest,
  RegisterUsuarioRequest,
} from '../models/api.models';
import { readStoredSession, writeStoredSession } from '../auth-session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/auth`;

  private readonly _user = signal<AuthResponse | null>(readStoredSession());
  readonly user = this._user.asReadonly();

  loginUsuario(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<ApiResponse<AuthResponse>>(`${this.baseUrl}/login-usuario`, credentials)
      .pipe(
        map((response) => response.data),
        tap((session) => this.setSession(session))
      );
  }

  registerUsuario(payload: RegisterUsuarioRequest): Observable<AuthResponse> {
    return this.http
      .post<ApiResponse<AuthResponse>>(`${this.baseUrl}/register-usuario`, payload)
      .pipe(
        map((response) => response.data),
        tap((session) => this.setSession(session))
      );
  }

  loginSuporte(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<ApiResponse<AuthResponse>>(`${this.baseUrl}/login-suporte`, credentials)
      .pipe(
        map((response) => response.data),
        tap((session) => this.setSession(session))
      );
  }

  logout(): void {
    this._user.set(null);
    writeStoredSession(null);
  }

  updateStoredProfile(partial: Partial<Pick<AuthResponse, 'nome' | 'sobrenome' | 'email'>>): void {
    const current = this._user();
    if (!current) return;
    const updated: AuthResponse = { ...current, ...partial };
    this._user.set(updated);
    writeStoredSession(updated);
  }

  private setSession(session: AuthResponse): void {
    this._user.set(session);
    writeStoredSession(session);
  }
}
