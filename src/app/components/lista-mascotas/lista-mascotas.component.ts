import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-lista-mascotas',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './lista-mascotas.component.html',
  styleUrls: ['./lista-mascotas.component.css']
})
export class ListaMascotas implements OnInit {
  
  // Propiedades CORREGIDAS
  estadisticas = {
    totalMascotas: 0,
    mascotasActivas: 0,
    alertasMedicas: 0,
    vacunasPendientes: 0
  };

  filtroBusqueda: string = '';
  filtroEspecie: string = '';
  filtroEstado: string = '';

  // Tu array de mascotas existente
  mascotas: any[] = [];

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    // Aquí cargas tus mascotas reales
    this.mascotas = []; // tus mascotas aquí
    this.calcularEstadisticas();
  }

  calcularEstadisticas(): void {
    // Lógica para calcular estadísticas
    this.estadisticas.totalMascotas = this.mascotas.length;
    this.estadisticas.mascotasActivas = this.mascotas.filter(m => this.getEstadoSalud(m) === 'saludable').length;
    // Agrega más cálculos según necesites
  }

  // Métodos CORREGIDOS
  getEspecieIcon(especie: string): string {
    const iconos: { [key: string]: string } = {
      'perro': '🐕',
      'gato': '🐈',
      'ave': '🐦',
      'roedor': '🐹',
      'otro': '❓'
    };
    return iconos[especie] || '🐾';
  }

  getEstadoSalud(mascota: any): string {
    // Lógica para determinar estado de salud
    return 'saludable';
  }

  getEstadoSaludTexto(mascota: any): string {
    const estados: { [key: string]: string } = {
      'saludable': 'Saludable',
      'leve': 'Atención Leve',
      'grave': 'Atención Urgente',
      'cronico': 'Crónico'
    };
    return estados[this.getEstadoSalud(mascota)] || 'No evaluado';
  }

  getUltimaConsulta(mascota: any): any {
    // Retorna la última consulta
    return null; // Implementa tu lógica
  }

  getProximaCita(mascota: any): any {
    // Retorna la próxima cita
    return null; // Implementa tu lógica
  }

  formatearFecha(fecha: Date): string {
    return fecha.toLocaleDateString('es-PE');
  }

  limpiarFiltros(): void {
    this.filtroBusqueda = '';
    this.filtroEspecie = '';
    this.filtroEstado = '';
  }

  get mascotasFiltradas(): any[] {
    let resultado = this.mascotas;

    if (this.filtroBusqueda) {
      const busqueda = this.filtroBusqueda.toLowerCase();
      resultado = resultado.filter(m =>
        m.nombre.toLowerCase().includes(busqueda) ||
        m.dueno?.nombre.toLowerCase().includes(busqueda) ||
        m.especie.toLowerCase().includes(busqueda)
      );
    }

    if (this.filtroEspecie) {
      resultado = resultado.filter(m => m.especie === this.filtroEspecie);
    }

    return resultado;
  }

  // Métodos de acciones
  verHistorialCompleto(mascotaId: string): void {
    console.log('Ver historial de:', mascotaId);
  }

  editarMascota(mascotaId: string): void {
    console.log('Editar mascota:', mascotaId);
  }

  agregarConsulta(mascotaId: string): void {
    console.log('Agregar consulta a:', mascotaId);
  }

  verVacunas(mascotaId: string): void {
    console.log('Ver vacunas de:', mascotaId);
  }

  // Mantén tu método existente para nueva mascota
  nuevaMascota(): void {
    // Tu lógica existente
  }
}