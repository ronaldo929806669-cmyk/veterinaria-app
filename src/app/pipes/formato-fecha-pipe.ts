import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatoFecha',
  standalone: true
})
export class FormatoFechaPipe implements PipeTransform {

  transform(value: Date | string | null | undefined, formato: 'corto' | 'largo' | 'hora' = 'corto'): string {
    if (!value) return '';

    const fecha = typeof value === 'string' ? new Date(value) : value;

    if (!(fecha instanceof Date) || isNaN(fecha.getTime())) {
      return '';
    }

    const opciones: Intl.DateTimeFormatOptions = {};

    switch (formato) {
      case 'corto':
        // Ejemplo: 27/10/2025
        return fecha.toLocaleDateString('es-PE', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        });

      case 'largo':
        // Ejemplo: Lunes, 27 de octubre de 2025
        return fecha.toLocaleDateString('es-PE', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric'
        });

      case 'hora':
        // Ejemplo: 27/10/2025, 14:30
        return fecha.toLocaleString('es-PE', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });

      default:
        return fecha.toLocaleDateString('es-PE');
    }
  }
}