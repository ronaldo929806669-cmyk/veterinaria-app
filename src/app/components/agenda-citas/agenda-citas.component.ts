// src/app/components/agenda-citas/agenda-citas.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CitaService } from '../../services/cita.service';
import { MascotaService } from '../../services/mascota.service';
import { Cita } from '../../models/cita';
import { Mascota } from '../../models/mascota';

@Component({
  selector: 'app-agenda-citas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './agenda-citas.component.html',
  styleUrls: ['./agenda-citas.component.css']
})
export class AgendaCitasComponent implements OnInit {
  citas: Cita[] = [];
  mascotas: Mascota[] = [];
  
  // ✅ Propiedad para resaltar citas de hoy en la plantilla
  hoy = new Date();

  // Filtros
  filtroEstado: string = 'todas';
  filtroFecha: string = '';
  filtroBusqueda: string = '';
  
  // Formulario
  mostrarFormulario: boolean = false;
  modoEdicion: boolean = false;
  citaSeleccionada: Cita | null = null;
  
  // ✅ FORMULARIO NUEVA CITA - CORREGIDO
  nuevaCita: {
    mascotaId: string;
    duenoId: string;
    fecha: string;
    hora: string;
    motivo: string;
    estado: 'pendiente' | 'confirmada' | 'completada' | 'cancelada';
    observaciones: string;
    veterinario: string;
    costo: number;
    nombreMascota?: string;
    nombreDueno?: string;
  } = {
    mascotaId: '',
    duenoId: '',
    fecha: '',
    hora: '',
    motivo: '',
    estado: 'pendiente',
    observaciones: '',
    veterinario: '',
    costo: 0
  };

  // Estadísticas
  estadisticas = {
    total: 0,
    pendientes: 0,
    confirmadas: 0,
    completadas: 0,
    canceladas: 0,
    hoy: 0
  };

  constructor(
    private citaService: CitaService,
    private mascotaService: MascotaService
  ) {}

  ngOnInit(): void {
    this.cargarDatos();
    this.actualizarEstadisticas();
  }

  cargarDatos(): void {
    this.citas = this.citaService.obtenerCitas();
    this.mascotas = this.mascotaService.obtenerTodasLasMascotas();
  }

  actualizarEstadisticas(): void {
    this.estadisticas = this.citaService.obtenerEstadisticas();
  }

  get citasFiltradas(): Cita[] {
    let resultado = [...this.citas];

    if (this.filtroEstado !== 'todas') {
      resultado = resultado.filter(c => c.estado === this.filtroEstado);
    }

    if (this.filtroFecha) {
      const fechaFiltro = new Date(this.filtroFecha);
      resultado = resultado.filter(c => {
        const fechaCita = new Date(c.fecha);
        return fechaCita.toDateString() === fechaFiltro.toDateString();
      });
    }

    if (this.filtroBusqueda) {
      const busqueda = this.filtroBusqueda.toLowerCase();
      resultado = resultado.filter(c =>
        c.nombreMascota?.toLowerCase().includes(busqueda) ||
        c.nombreDueno?.toLowerCase().includes(busqueda) ||
        c.motivo.toLowerCase().includes(busqueda) ||
        c.veterinario?.toLowerCase().includes(busqueda)
      );
    }

    return resultado.sort((a, b) => {
      const fechaA = new Date(a.fecha + ' ' + a.hora);
      const fechaB = new Date(b.fecha + ' ' + b.hora);
      return fechaA.getTime() - fechaB.getTime(); // ✅ CORRECCIÓN: Orden ascendente (más antiguo primero)
    });
  }

  abrirFormulario(): void {
    this.mostrarFormulario = true;
    this.modoEdicion = false;
    this.resetearFormulario();
  }

  cerrarFormulario(): void {
    this.mostrarFormulario = false;
    this.resetearFormulario();
  }

  resetearFormulario(): void {
    this.nuevaCita = {
      mascotaId: '',
      duenoId: '',
      fecha: '',
      hora: '',
      motivo: '',
      estado: 'pendiente',
      observaciones: '',
      veterinario: '',
      costo: 0
    };
    this.citaSeleccionada = null;
  }

  // ✅ MÉTODO CORREGIDO: Cuando seleccionan mascota
  onMascotaSeleccionada(): void {
    if (this.nuevaCita.mascotaId) {
      const mascota = this.mascotas.find(m => m.id === this.nuevaCita.mascotaId);
      if (mascota) {
        this.nuevaCita.duenoId = mascota.duenoId || '';
        
        // ✅ OBTENER NOMBRE DEL OBJETO DUENO
        this.nuevaCita.nombreMascota = mascota.nombre;
        this.nuevaCita.nombreDueno = `${mascota.dueno.nombre} ${mascota.dueno.apellido}`;
      }
    } else {
      this.nuevaCita.duenoId = '';
      this.nuevaCita.nombreMascota = '';
      this.nuevaCita.nombreDueno = '';
    }
  }

  // ✅ MÉTODO CORREGIDO: Guardar cita
  guardarCita(): void {
    if (!this.validarFormulario()) {
      alert('Por favor complete todos los campos requeridos');
      return;
    }

    try {
      // Convertir string a Date
      const fechaCita = new Date(this.nuevaCita.fecha);
      
      // Validar fecha
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      if (fechaCita < hoy) {
        alert('No puede agendar citas en fechas pasadas');
        return;
      }

      // ✅ CREAR CITA COMPLETA
      const citaParaGuardar: Omit<Cita, 'id'> = {
        mascotaId: this.nuevaCita.mascotaId,
        duenoId: this.nuevaCita.duenoId,
        fecha: fechaCita,
        hora: this.nuevaCita.hora,
        motivo: this.nuevaCita.motivo,
        estado: this.nuevaCita.estado,
        observaciones: this.nuevaCita.observaciones,
        veterinario: this.nuevaCita.veterinario,
        costo: this.nuevaCita.costo,
        fechaCreacion: new Date(),
        nombreMascota: this.nuevaCita.nombreMascota || '',
        nombreDueno: this.nuevaCita.nombreDueno || ''
      };

      if (this.modoEdicion && this.citaSeleccionada) {
        // ✅ Mantener la fecha de creación original en edición
        citaParaGuardar.fechaCreacion = this.citaSeleccionada.fechaCreacion;
        this.citaService.actualizarCita(this.citaSeleccionada.id, { 
          ...citaParaGuardar, 
          id: this.citaSeleccionada.id 
        } as Cita);
        alert('Cita actualizada exitosamente');
      } else {
        this.citaService.agregarCita(citaParaGuardar);
        alert('Cita agendada exitosamente');
      }

      this.cargarDatos();
      this.actualizarEstadisticas();
      this.cerrarFormulario();
    } catch (error) {
      alert('Error al guardar la cita: ' + error);
    }
  }

  validarFormulario(): boolean {
    // Verifica que mascotaId esté seleccionado (para obtener los nombres)
    if (!this.nuevaCita.mascotaId) {
      alert('Por favor seleccione una mascota');
      return false;
    }

    return !!(
      this.nuevaCita.mascotaId &&
      this.nuevaCita.fecha &&
      this.nuevaCita.hora &&
      this.nuevaCita.motivo &&
      this.nuevaCita.veterinario
    );
  }

  // ✅ MÉTODO CORREGIDO: Editar cita
  editarCita(cita: Cita): void {
    this.citaSeleccionada = cita;
    this.modoEdicion = true;
    this.mostrarFormulario = true;
    
    this.nuevaCita = {
      mascotaId: cita.mascotaId,
      duenoId: cita.duenoId,
      fecha: this.dateToString(cita.fecha),
      hora: cita.hora,
      motivo: cita.motivo,
      estado: cita.estado,
      observaciones: cita.observaciones || '',
      veterinario: cita.veterinario || '',
      costo: cita.costo || 0,
      nombreMascota: cita.nombreMascota || '',
      nombreDueno: cita.nombreDueno || ''
    };
  }

  cambiarEstado(id: string, nuevoEstado: Cita['estado']): void {
    if (confirm(`¿Está seguro de cambiar el estado a ${nuevoEstado}?`)) {
      this.citaService.cambiarEstado(id, nuevoEstado);
      this.cargarDatos();
      this.actualizarEstadisticas();
      alert(`Cita ${nuevoEstado} exitosamente`);
    }
  }

  eliminarCita(id: string): void {
    if (confirm('¿Está seguro de eliminar esta cita?')) {
      this.citaService.eliminarCita(id);
      this.cargarDatos();
      this.actualizarEstadisticas();
      alert('Cita eliminada exitosamente');
    }
  }

  getEstadoClass(estado: string): string {
    const clases: { [key: string]: string } = {
      'pendiente': 'bg-yellow-100 text-yellow-800',
      'confirmada': 'bg-blue-100 text-blue-800',
      'completada': 'bg-green-100 text-green-800',
      'cancelada': 'bg-red-100 text-red-800'
    };
    return clases[estado] || 'bg-gray-100 text-gray-800';
  }

  getEstadoTexto(estado: string): string {
    const textos: { [key: string]: string } = {
      'pendiente': 'Pendiente',
      'confirmada': 'Confirmada',
      'completada': 'Completada',
      'cancelada': 'Cancelada'
    };
    return textos[estado] || estado;
  }

  formatearFecha(fecha: Date | string): string {
    try {
      const f = new Date(fecha);
      return f.toLocaleDateString('es-PE', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    } catch (error) {
      return 'Fecha inválida';
    }
  }

  esCitaDeHoy(fecha: Date | string): boolean {
    try {
      const fechaCita = new Date(fecha);
      const hoy = new Date();
      return fechaCita.toDateString() === hoy.toDateString();
    } catch (error) {
      return false;
    }
  }

  // ✅ Helper: Date → string YYYY-MM-DD
  private dateToString(date: Date | string): string {
    try {
      const d = new Date(date);
      if (isNaN(d.getTime())) {
        return '';
      }
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    } catch (error) {
      return '';
    }
  }

  // ✅ CORRECCIÓN: Limpiar filtros
  limpiarFiltros(): void {
    this.filtroEstado = 'todas';
    this.filtroFecha = '';
    this.filtroBusqueda = '';
  }
}