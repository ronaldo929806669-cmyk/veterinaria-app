// src/app/services/dueno.service.ts
import { Injectable } from '@angular/core';
import { Dueno } from '../models/dueno';

@Injectable({
  providedIn: 'root'
})
export class DuenoService {
  private duenos: Dueno[] = [];
  private nextId = 1;

  constructor() {
    this.cargarDuenos();
  }

  private cargarDuenos(): void {
    const duenosGuardados = localStorage.getItem('duenos');
    if (duenosGuardados) {
      this.duenos = JSON.parse(duenosGuardados).map((dueno: any) => ({
        ...dueno,
        fechaRegistro: dueno.fechaRegistro ? new Date(dueno.fechaRegistro) : new Date()
      }));
      
      if (this.duenos.length > 0) {
        const maxId = Math.max(...this.duenos.map(d => parseInt(d.id)));
        this.nextId = maxId + 1;
      }
    }
  }

  private guardarDuenos(): void {
    localStorage.setItem('duenos', JSON.stringify(this.duenos));
  }

  // Obtener todos los dueños
  obtenerDuenos(): Dueno[] {
    return [...this.duenos];
  }

  // Obtener dueño por ID
  obtenerDuenoPorId(id: string): Dueno | undefined {
    return this.duenos.find(d => d.id === id);
  }

  // Agregar nuevo dueño
  agregarDueno(dueno: Omit<Dueno, 'id' | 'fechaRegistro'>): Dueno {
    const nuevoDueno: Dueno = {
      ...dueno,
      id: this.nextId.toString(),
      fechaRegistro: new Date()
    };
    
    this.nextId++;
    this.duenos.push(nuevoDueno);
    this.guardarDuenos();
    
    return nuevoDueno;
  }

  // Actualizar dueño
  actualizarDueno(id: string, duenoActualizado: Partial<Dueno>): boolean {
    const index = this.duenos.findIndex(d => d.id === id);
    
    if (index !== -1) {
      this.duenos[index] = {
        ...this.duenos[index],
        ...duenoActualizado,
        id: this.duenos[index].id,
        fechaRegistro: this.duenos[index].fechaRegistro
      };
      
      this.guardarDuenos();
      return true;
    }
    
    return false;
  }

  // Eliminar dueño
  eliminarDueno(id: string): boolean {
    const index = this.duenos.findIndex(d => d.id === id);
    
    if (index !== -1) {
      this.duenos.splice(index, 1);
      this.guardarDuenos();
      return true;
    }
    
    return false;
  }

  // Buscar dueños por término
  buscarDuenos(termino: string): Dueno[] {
    if (!termino) return this.duenos;
    
    const terminoBusqueda = termino.toLowerCase();
    return this.duenos.filter(d =>
      d.nombre.toLowerCase().includes(terminoBusqueda) ||
      d.apellido.toLowerCase().includes(terminoBusqueda) ||
      d.telefono.includes(terminoBusqueda) ||
      d.email.toLowerCase().includes(terminoBusqueda) ||
      d.dni.includes(terminoBusqueda)
    );
  }

  // Obtener dueño por DNI
  obtenerDuenoPorDni(dni: string): Dueno | undefined {
    return this.duenos.find(d => d.dni === dni);
  }

  // Obtener total de dueños
  obtenerTotalDuenos(): number {
    return this.duenos.length;
  }

  // Verificar si existe un DNI
  existeDni(dni: string, idExcluir?: string): boolean {
    return this.duenos.some(d => d.dni === dni && d.id !== idExcluir);
  }

  // Verificar si existe un email
  existeEmail(email: string, idExcluir?: string): boolean {
    return this.duenos.some(d => d.email === email && d.id !== idExcluir);
  }
}