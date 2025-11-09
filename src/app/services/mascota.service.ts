import { Injectable } from '@angular/core';
import { Mascota } from '../models/mascota';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {
  private readonly STORAGE_KEY = 'veterinaria_mascotas';

  constructor() {}

  // 📥 Cargar mascotas del localStorage
  private cargarMascotas(): Mascota[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
    return [];
  }

  // 💾 Guardar mascotas en localStorage
  private guardarMascotas(mascotas: Mascota[]): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(mascotas));
  }

  // 📋 OBTENER todas las mascotas
  obtenerTodasLasMascotas(): Mascota[] {
    return this.cargarMascotas();
  }

  // 🔍 OBTENER una mascota por ID
  obtenerMascotaPorId(id: string): Mascota | null {
    const mascotas = this.cargarMascotas();
    return mascotas.find(m => m.id === id) || null;
  }

  // 👤 OBTENER mascotas por dueño
  obtenerMascotasPorDueno(duenoId: string): Mascota[] {
    const mascotas = this.cargarMascotas();
    return mascotas.filter(m => m.duenoId === duenoId);
  }

  // ➕ AGREGAR nueva mascota
  guardarMascota(mascota: Mascota): void {
    const mascotas = this.cargarMascotas();
    mascotas.push(mascota);
    this.guardarMascotas(mascotas);
    console.log('✅ Mascota guardada:', mascota);
  }

  // ✏️ ACTUALIZAR una mascota existente
  actualizarMascota(mascotaActualizada: Mascota): void {
    const mascotas = this.cargarMascotas();
    const index = mascotas.findIndex(m => m.id === mascotaActualizada.id);
    
    if (index !== -1) {
      mascotas[index] = mascotaActualizada;
      this.guardarMascotas(mascotas);
      console.log('✅ Mascota actualizada:', mascotaActualizada);
    }
  }

  // 🗑️ ELIMINAR mascota
  eliminarMascota(id: string): boolean {
    const mascotas = this.cargarMascotas();
    const index = mascotas.findIndex(m => m.id === id);
    
    if (index !== -1) {
      mascotas.splice(index, 1);
      this.guardarMascotas(mascotas);
      console.log('✅ Mascota eliminada');
      return true;
    }
    return false;
  }

  // 🔢 CONTAR total de mascotas
  contarMascotas(): number {
    return this.cargarMascotas().length;
  }

  // 📊 CONTAR mascotas por especie
  contarPorEspecie(especie: string): number {
    const mascotas = this.cargarMascotas();
    return mascotas.filter(m => m.especie === especie).length;
  }
}