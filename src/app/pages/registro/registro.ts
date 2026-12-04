import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth-service';

// Reto sesión 7: /registro llama a POST /api/auth/registro y luego inicia sesión
@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-registro',
  styleUrl: './registro.css',
  templateUrl: './registro.html',
})
export class Registro {
  private auth = inject(AuthService);
  private router = inject(Router);

  protected nombre = signal('');
  protected email = signal('');
  protected password = signal('');
  protected errores = signal<string[]>([]);

  registrar() {
    this.auth.registro(this.nombre(), this.email(), this.password()).subscribe({
      next: () => this.router.navigate(['/']),
      // 400 (validación) o 409 (correo repetido) vienen del backend
      error: (e) => this.errores.set([e.error?.message].flat()),
    });
  }
}
