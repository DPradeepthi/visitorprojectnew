import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';

export type AppRole = 'Admin' | 'Employee' | 'Security';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  login(body: { email: string; password: string }): Observable<any> {
    return this.http.post(`${this.base}/api/auth/login`, body);
  }

  register(body: {
    fullName: string;
    email: string;
    password: string;
    role: AppRole;
  }): Observable<any> {
    return this.http.post(`${this.base}/api/auth/register`, body);
  }

  getMe(): Observable<any> {
    return this.http.get(`${this.base}/api/me`);
  }

  saveSession(res: any) {
    localStorage.setItem('token', res.token);
    localStorage.setItem('role', res.role);
    localStorage.setItem('name', res.fullName);
    localStorage.setItem('email', res.email);
    localStorage.setItem('userId', res.userId);
  }

  logout() {
    localStorage.clear();
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getRole(): AppRole | null {
    return localStorage.getItem('role') as AppRole;
  }

  getName(): string {
    return localStorage.getItem('name') || '';
  }

  getEmail(): string {
    return localStorage.getItem('email') || '';
  }

  getUserId(): string {
    return localStorage.getItem('userId') || '';
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}
