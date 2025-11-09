import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'estadoCita',
  standalone: true
})
export class EstadoCitaPipe implements PipeTransform {

  transform(estado: string, tipo: 'texto' | 'clase' | 'icono' = 'texto'): string {
    const estados = {
      pendiente: {
        texto: 'Pendiente',
        clase: 'badge-warning',
        icono: '⏳'
      },
      confirmada: {
        texto: 'Confirmada',
        clase: 'badge-info',
        icono: '✓'
      },
      completada: {
        texto: 'Completada',
        clase: 'badge-success',
        icono: '✓✓'
      },
      cancelada: {
        texto: 'Cancelada',
        clase: 'badge-danger',
        icono: '✗'
      }
    };

    const estadoInfo = estados[estado as keyof typeof estados];

    if (!estadoInfo) {
      return estado;
    }

    switch (tipo) {
      case 'texto':
        return estadoInfo.texto;
      case 'clase':
        return estadoInfo.clase;
      case 'icono':
        return estadoInfo.icono;
      default:
        return estadoInfo.texto;
    }
  }
}