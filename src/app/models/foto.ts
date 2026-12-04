// PASO 43: interfaces que reflejan el JSON de la API
export interface Etiqueta {
  id: number;
  texto: string;
}

export interface Foto {
  id: number;
  titulo: string;
  descripcion: string | null;
  calificacion: number;
  ruta: string;
  etiquetas: Etiqueta[];
}

export interface Pagina<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export type NuevaFoto = Pick<Foto, 'titulo' | 'descripcion' | 'calificacion' | 'ruta'> & {
  etiquetas: string[];
};
