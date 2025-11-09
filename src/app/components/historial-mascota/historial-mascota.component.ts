import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-historial-mascota',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './historial-mascota.component.html',
  styleUrls: ['./historial-mascota.component.css']
})
export class HistorialMascotaComponent implements OnInit {
  mascota: any = null;
  historial: any[] = [];
  historialFiltrado: any[] = [];
  alertasUrgentes: any[] = [];
  
  filtroTipo: string = 'todos';

  estadisticas = {
    totalRegistros: 0,
    totalConsultas: 0,
    totalVacunas: 0,
    alertasActivas: 0
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.cargarMascota();
    this.cargarHistorial();
    this.calcularEstadisticas();
  }

  cargarMascota(): void {
    const mascotaId = this.route.snapshot.paramMap.get('id');
    // Aquí cargarías la mascota del servicio
    this.mascota = {
      id: mascotaId,
      nombre: 'Max',
      especie: 'perro',
      raza: 'Labrador Retriever',
      edad: 3,
      peso: 25,
      color: 'Dorado',
      sexo: 'Macho',
      dueno: {
        nombre: 'Juan',
        apellido: 'Pérez',
        telefono: '+51 987 654 321',
        email: 'juan@email.com',
        direccion: 'Av. Siempre Viva 123'
      }
    };
  }

  cargarHistorial(): void {
    // Datos de ejemplo
    this.historial = [
      {
        id: 1,
        tipo: 'consulta',
        titulo: 'Consulta de rutina',
        fecha: new Date('2024-01-15'),
        veterinario: 'Dra. García',
        diagnostico: 'Mascota en buen estado de salud general',
        tratamiento: 'Control de peso y dieta balanceada',
        observaciones: 'Mantener ejercicio regular',
        costo: 80.00,
        estado: 'completado'
      },
      {
        id: 2,
        tipo: 'vacuna',
        titulo: 'Vacuna antirrábica',
        fecha: new Date('2024-01-10'),
        veterinario: 'Dr. López',
        diagnostico: 'Aplicación de vacuna anual',
        tratamiento: 'Vacuna antirrábica',
        medicamentos: ['Rabivac'],
        costo: 45.00,
        estado: 'completado',
        proximoControl: new Date('2025-01-10')
      }
    ];
    this.historialFiltrado = [...this.historial];
  }

  calcularEstadisticas(): void {
    this.estadisticas.totalRegistros = this.historial.length;
    this.estadisticas.totalConsultas = this.historial.filter(r => r.tipo === 'consulta').length;
    this.estadisticas.totalVacunas = this.historial.filter(r => r.tipo === 'vacuna').length;
    this.estadisticas.alertasActivas = this.alertasUrgentes.length;
  }

  getEspecieIcon(especie: string): string {
    const iconos: { [key: string]: string } = {
      'perro': '🐕',
      'gato': '🐈',
      'ave': '🐦',
      'roedor': '🐹'
    };
    return iconos[especie] || '🐾';
  }

  getEstadoSalud(): string {
    // Lógica para determinar estado de salud
    return 'saludable';
  }

  getEstadoSaludTexto(): string {
    const estados: { [key: string]: string } = {
      'saludable': 'Saludable',
      'leve': 'Atención Leve',
      'grave': 'Atención Urgente'
    };
    return estados[this.getEstadoSalud()] || 'No evaluado';
  }

  getEstadoSaludIcon(): string {
    const iconos: { [key: string]: string } = {
      'saludable': '🟢',
      'leve': '🟡',
      'grave': '🔴'
    };
    return iconos[this.getEstadoSalud()] || '⚪';
  }

  getTipoRegistroIcono(tipo: string): string {
    const iconos: { [key: string]: string } = {
      'consulta': '🏥',
      'vacuna': '💉',
      'procedimiento': '🔧',
      'emergencia': '🚨'
    };
    return iconos[tipo] || '📋';
  }

  getTipoRegistroClase(tipo: string): string {
    return tipo;
  }

  getEstadoRegistroClase(estado: string): string {
    return `estado-${estado}`;
  }

  formatearFecha(fecha: Date): string {
    return fecha.toLocaleDateString('es-PE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  filtrarPorTipo(tipo: string): void {
    this.filtroTipo = tipo;
    if (tipo === 'todos') {
      this.historialFiltrado = [...this.historial];
    } else {
      this.historialFiltrado = this.historial.filter(registro => registro.tipo === tipo);
    }
  }

  agregarRegistro(): void {
    // Navegar a formulario de nuevo registro
    console.log('Agregar nuevo registro');
  }

  editarRegistro(registroId: number): void {
    console.log('Editar registro:', registroId);
  }

  eliminarRegistro(registroId: number): void {
    if (confirm('¿Está seguro de eliminar este registro?')) {
      console.log('Eliminar registro:', registroId);
    }
  }

  imprimirRegistro(registroId: number): void {
    console.log('Imprimir registro:', registroId);
  }
}