import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { Router } from '@angular/router';
import { switchMap, tap } from 'rxjs';
import { API_URL } from '../api.config';

// PASO 44: el token vive en una signal y en localStorage
@Service()
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  readonly token = signal<string | null>(localStorage.getItem('token'));
  readonly autenticado = computed(() => this.token() !== null);

  login(email: string, password: string) {
    return this.http
      .post<{ access_token: string }>(`${API_URL}/auth/login`, { email, password })
      .pipe(
        tap(({ access_token }) => {
          localStorage.setItem('token', access_token);
          this.token.set(access_token);
        }),
      );
  }

  // Reto sesión 7: registra al usuario y luego inicia sesión con los mismos datos
  registro(nombre: string, email: string, password: string) {
    return this.http
      .post(`${API_URL}/auth/registro`, { nombre, email, password })
      .pipe(switchMap(() => this.login(email, password)));
  }

  logout() {
    localStorage.removeItem('token');
    this.token.set(null);
    this.router.navigate(['/login']);
  }
}
