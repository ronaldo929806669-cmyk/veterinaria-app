// src/app/services/cita.service.ts
import { Injectable } from '@angular/core';
import { Cita } from '../models/cita';
import { MascotaService } from './mascota.service';
import { DuenoService } from './dueno.service';

@Injectable({
  providedIn: 'root'
})
export class CitaService {
  private citas: Cita[] = [];
  private nextId = 1;

  constructor(
    private mascotaService: MascotaService,
    private duenoService: DuenoService
  ) {
    this.cargarCitas();
  }

  private cargarCitas(): void {
    const citasGuardadas = localStorage.getItem('citas');
    if (citasGuardadas) {
      this.citas = JSON.parse(citasGuardadas).map((cita: any) => ({
        ...cita,
        fecha: new Date(cita.fecha),
        fechaCreacion: cita.fechaCreacion ? new Date(cita.fechaCreacion) : new Date()
      }));
      
      if (this.citas.length > 0) {
        const maxId = Math.max(...this.citas.map(c => parseInt(c.id)));
        this.nextId = maxId + 1;
      }
    }
  }

  private guardarCitas(): void {
    localStorage.setItem('citas', JSON.stringify(this.citas));
  }

  obtenerCitas(): Cita[] {
    return this.citas.map(cita => this.enriquecerCita(cita));
  }

  obtenerCitasPorEstado(estado: string): Cita[] {
    return this.citas
      .filter(c => c.estado === estado)
      .map(cita => this.enriquecerCita(cita));
  }

  obtenerCitasHoy(): Cita[] {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    
    return this.citas
      .filter(c => {
        const fechaCita = new Date(c.fecha);
        fechaCita.setHours(0, 0, 0, 0);
        return fechaCita.getTime() === hoy.getTime();
      })
      .map(cita => this.enriquecerCita(cita));
  }

  // ✅ MÉTODO NUEVO AGREGADO
  obtenerCitasPorFecha(fecha: Date): Cita[] {
    const fechaBusqueda = new Date(fecha);
    fechaBusqueda.setHours(0, 0, 0, 0);
    
    return this.citas
      .filter(c => {
        const fechaCita = new Date(c.fecha);
        fechaCita.setHours(0, 0, 0, 0);
        return fechaCita.getTime() === fechaBusqueda.getTime();
      })
      .map(cita => this.enriquecerCita(cita));
  }

  obtenerCitasPendientes(): Cita[] {
    return this.obtenerCitasPorEstado('pendiente');
  }

  obtenerCitaPorId(id: string): Cita | undefined {
    const cita = this.citas.find(c => c.id === id);
    return cita ? this.enriquecerCita(cita) : undefined;
  }

  obtenerCitasPorMascota(mascotaId: string): Cita[] {
    return this.citas
      .filter(c => c.mascotaId === mascotaId)
      .map(cita => this.enriquecerCita(cita));
  }

  agregarCita(cita: Omit<Cita, 'id' | 'fechaCreacion'>): Cita {
    const nuevaCita: Cita = {
      ...cita,
      id: this.nextId.toString(),
      fechaCreacion: new Date(),
      fecha: new Date(cita.fecha)
    };
    
    this.nextId++;
    this.citas.push(nuevaCita);
    this.guardarCitas();
    
    return this.enriquecerCita(nuevaCita);
  }

  actualizarCita(id: string, citaActualizada: Partial<Cita>): boolean {
    const index = this.citas.findIndex(c => c.id === id);
    
    if (index !== -1) {
      this.citas[index] = {
        ...this.citas[index],
        ...citaActualizada,
        id: this.citas[index].id,
        fechaCreacion: this.citas[index].fechaCreacion
      };
      
      this.guardarCitas();
      return true;
    }
    
    return false;
  }

  cambiarEstado(id: string, nuevoEstado: Cita['estado']): boolean {
    return this.actualizarCita(id, { estado: nuevoEstado });
  }

  cancelarCita(id: string): boolean {
    return this.cambiarEstado(id, 'cancelada');
  }

  confirmarCita(id: string): boolean {
    return this.cambiarEstado(id, 'confirmada');
  }

  completarCita(id: string): boolean {
    return this.cambiarEstado(id, 'completada');
  }

  eliminarCita(id: string): boolean {
    const index = this.citas.findIndex(c => c.id === id);
    
    if (index !== -1) {
      this.citas.splice(index, 1);
      this.guardarCitas();
      return true;
    }
    
    return false;
  }

  obtenerEstadisticas() {
    return {
      total: this.citas.length,
      pendientes: this.citas.filter(c => c.estado === 'pendiente').length,
      confirmadas: this.citas.filter(c => c.estado === 'confirmada').length,
      completadas: this.citas.filter(c => c.estado === 'completada').length,
      canceladas: this.citas.filter(c => c.estado === 'cancelada').length,
      hoy: this.obtenerCitasHoy().length
    };
  }

  private enriquecerCita(cita: Cita): Cita {
    const mascota = this.mascotaService.obtenerMascotaPorId(cita.mascotaId);
    
    let nombreDueno = 'Desconocido';
    
    if (mascota) {
      if (mascota.dueno) {
        nombreDueno = `${mascota.dueno.nombre} ${mascota.dueno.apellido}`;
      } 
      else if (mascota.duenoId) {
        const dueno = this.duenoService.obtenerDuenoPorId(mascota.duenoId);
        if (dueno) {
          nombreDueno = `${dueno.nombre} ${dueno.apellido}`;
        }
      }
    }
    
    return {
      ...cita,
      nombreMascota: mascota?.nombre || 'Desconocido',
      nombreDueno: nombreDueno
    };
  }
}