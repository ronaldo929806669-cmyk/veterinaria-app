import { Injectable } from '@angular/core';

export interface RegistroMedico {
  id: string;
  mascotaId: string;
  fecha: Date;
  tipo: 'consulta' | 'vacuna' | 'cirugia' | 'emergencia' | 'control';
  veterinario: string;
  diagnostico: string;
  tratamiento: string;
  medicamentos?: string;
  proximaVisita?: Date;
  peso?: number;
  temperatura?: number;
  notas?: string;
}

@Injectable({
  providedIn: 'root'
})
export class HistorialService {
  private STORAGE_KEY = 'veterinaria_historial';

  agregarRegistro(registro: RegistroMedico): void {
    const historiales = this.obtenerTodosLosRegistros();
    historiales.push(registro);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(historiales));
  }

  obtenerTodosLosRegistros(): RegistroMedico[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  }

  obtenerHistorialPorMascota(mascotaId: string): RegistroMedico[] {
    return this.obtenerTodosLosRegistros()
      .filter(r => r.mascotaId === mascotaId)
      .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime());
  }

  actualizarRegistro(id: string, registroActualizado: RegistroMedico): void {
    const registros = this.obtenerTodosLosRegistros();
    const index = registros.findIndex(r => r.id === id);
    if (index !== -1) {
      registros[index] = registroActualizado;
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(registros));
    }
  }

  eliminarRegistro(id: string): void {
    let registros = this.obtenerTodosLosRegistros();
    registros = registros.filter(r => r.id !== id);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(registros));
  }

  contarPorTipo(tipo: string): number {
    return this.obtenerTodosLosRegistros().filter(r => r.tipo === tipo).length;
  }
}