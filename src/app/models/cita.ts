export interface Cita {
  id: string;
  mascotaId: string;
  duenoId: string;
  fecha: Date;
  hora: string;
  motivo: string;
  estado: 'pendiente' | 'confirmada' | 'completada' | 'cancelada';
  observaciones?: string;
  veterinario: string;
  costo?: number;
  fechaCreacion: Date;
  // ✅ AGREGAR estas propiedades para mostrar en la lista
  nombreMascota?: string;
  nombreDueno?: string;
}