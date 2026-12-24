import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AccessTokenResponse, LoginRequest, RegisterRequest } from '../models/auth';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly apiUrl = '/api/auth/';
  private readonly tokenKey = 'northwind.accessToken';
  private readonly expirationKey = 'northwind.accessTokenExpiration';
  private accessToken: AccessTokenResponse | null = null;
  readonly isAuthenticated = signal(false);

  constructor(private httpClient: HttpClient) {
    this.isAuthenticated.set(this.getAccessToken() !== null);
  }

  login(request: LoginRequest): Observable<AccessTokenResponse> {
    const { email, password } = request;
    return this.httpClient.post<AccessTokenResponse>(this.apiUrl + 'login', { email, password }).pipe(
      tap(token => this.saveAccessToken(token, request.remember))
    );
  }

  register(request: RegisterRequest): Observable<AccessTokenResponse> {
    return this.httpClient.post<AccessTokenResponse>(this.apiUrl + 'register', request).pipe(
      tap(token => this.saveAccessToken(token, false))
    );
  }

  getAccessToken(): string | null {
    if (this.accessToken && this.isValidToken(this.accessToken)) {
      this.isAuthenticated.set(true);
      return this.accessToken.token;
    }

    this.accessToken = this.readToken(sessionStorage) ?? this.readToken(localStorage);
    this.isAuthenticated.set(this.accessToken !== null);
    return this.accessToken?.token ?? null;
  }

  logout(): void {
    this.accessToken = null;
    this.clearToken(sessionStorage);
    this.clearToken(localStorage);
    this.isAuthenticated.set(false);
  }

  private saveAccessToken(token: AccessTokenResponse, remember: boolean): void {
    if (!this.isValidToken(token)) {
      throw new Error('The authentication response did not contain a valid access token.');
    }

    const storage = remember ? localStorage : sessionStorage;
    const otherStorage = remember ? sessionStorage : localStorage;
    storage.setItem(this.tokenKey, token.token);
    storage.setItem(this.expirationKey, token.expiration);
    this.clearToken(otherStorage);
    this.accessToken = token;
    this.isAuthenticated.set(true);
  }

  private readToken(storage: Storage): AccessTokenResponse | null {
    const token = storage.getItem(this.tokenKey);
    const expiration = storage.getItem(this.expirationKey);
    if (!token || !expiration) {
      this.clearToken(storage);
      return null;
    }

    const response = { token, expiration };
    if (!this.isValidToken(response)) {
      this.clearToken(storage);
      return null;
    }

    return response;
  }

  private isValidToken(value: unknown): value is AccessTokenResponse {
    if (!value || typeof value !== 'object' || !('token' in value) || !('expiration' in value)) {
      return false;
    }

    const token = value.token;
    const expiration = value.expiration;
    if (typeof token !== 'string' || !token.trim() || typeof expiration !== 'string') {
      return false;
    }

    const expirationTime = Date.parse(expiration);
    return Number.isFinite(expirationTime) && expirationTime > Date.now();
  }

  private clearToken(storage: Storage): void {
    storage.removeItem(this.tokenKey);
    storage.removeItem(this.expirationKey);
  }
}
