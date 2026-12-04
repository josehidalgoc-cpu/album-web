import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Foto } from '../../models/foto';
import { AuthService } from '../../services/auth-service';
import { FotosService } from '../../services/fotos-service';

// PASO 50: galería
@Component({
  imports: [FormsModule],
  selector: 'app-galeria',
  styleUrl: './galeria.css',
  templateUrl: './galeria.html',
})
export class Galeria implements OnInit {
  private fotosService = inject(FotosService);
  protected auth = inject(AuthService);

  protected fotos = signal<Foto[]>([]);
  protected total = signal(0);
  protected cargando = signal(true);
  protected busqueda = signal('');

  // Reto sesión 7: paginación con total, page y limit de la respuesta
  protected pagina = signal(1);
  protected limite = signal(12);
  protected totalPaginas = computed(() => Math.max(1, Math.ceil(this.total() / this.limite())));

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.fotosService
      .listar({ q: this.busqueda(), page: this.pagina(), limit: this.limite() })
      .subscribe((pagina) => {
        this.fotos.set(pagina.data);
        this.total.set(pagina.total);
        this.pagina.set(pagina.page);
        this.limite.set(pagina.limit);
        this.cargando.set(false);
      });
  }

  // Una búsqueda nueva empieza en la página 1
  buscar() {
    this.pagina.set(1);
    this.cargar();
  }

  // Pista del reto: cambia la signal de la página y vuelve a llamar a cargar()
  irA(pagina: number) {
    this.pagina.set(pagina);
    this.cargar();
  }

  // Reto sesión 7: editar la calificación con PATCH
  calificar(foto: Foto, valor: string) {
    this.fotosService.actualizar(foto.id, { calificacion: Number(valor) }).subscribe({
      next: (actualizada) =>
        this.fotos.update((l) => l.map((f) => (f.id === foto.id ? { ...f, ...actualizada } : f))),
      error: (e) => alert([e.error?.message].flat().join('\n')),
    });
  }

  eliminar(foto: Foto) {
    this.fotosService.eliminar(foto.id).subscribe({
      next: () => this.fotos.update((l) => l.filter((f) => f.id !== foto.id)),
      error: (e) => alert(e.status === 403 ? 'Solo un admin puede eliminar' : 'Error'),
    });
  }
}
