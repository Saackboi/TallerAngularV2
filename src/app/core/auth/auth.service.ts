import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import type { ApiResponse } from '../models/api-response.model';

// Interfaces para las respuestas de login
interface LoginRequest {
  Email: string;
  Password: string;
}

interface RegisterRequest {
  Email: string;
  Password: string;
}

interface AuthData {
  token: string;
  email: string;
}

type AuthResponse = ApiResponse<AuthData>;

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly baseUrl = 'https://localhost:7130';
  private readonly tokenKey = 'auth_token';

  // Observable para que los componentes se entren de cambios en autenticación
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(private http: HttpClient) {}

  // Intenta iniciar sesión y almacena el token JWT
  login(email: string, password: string): Observable<AuthResponse> {
    const url = `${this.baseUrl}/api/Auth/login`;
    const payload: LoginRequest = { Email: email, Password: password };

    return this.http.post<AuthResponse>(url, payload).pipe(
      tap((response) => {
        if (response.success && response.data?.token) {
          this.setToken(response.data.token);
          this.isAuthenticatedSubject.next(true);
        }
      })
    );
  }

  // Registra un nuevo usuario
  register(email: string, password: string): Observable<AuthResponse> {
    const url = `${this.baseUrl}/api/Auth/register`;
    const payload: RegisterRequest = { Email: email, Password: password };

    return this.http.post<AuthResponse>(url, payload);
  }

  // Obtiene el token almacenado
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // Almacena el token en localStorage
  private setToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  // Verifica si existe un token válido
  private hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  // Cierra la sesión (limpia el token)
  logout(): void {
    localStorage.removeItem(this.tokenKey);
    this.isAuthenticatedSubject.next(false);
  }
}
