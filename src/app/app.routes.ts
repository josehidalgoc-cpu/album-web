import { Routes } from '@angular/router';
import { authGuard } from './core/auth-guard';
import { Galeria } from './pages/galeria/galeria';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { NuevaFoto } from './pages/nueva-foto/nueva-foto';

// PASO 47: solo fotos/nueva está protegida
export const routes: Routes = [
  { path: '', component: Galeria },
  { path: 'login', component: Login },
  { path: 'registro', component: Registro }, // Reto sesión 7
  { path: 'fotos/nueva', component: NuevaFoto, canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
