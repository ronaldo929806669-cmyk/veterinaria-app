import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MascotaService } from '../../services/mascota.service';
import { Mascota, Dueno } from '../../models/mascota';

@Component({
  selector: 'app-registro-mascota',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro-mascota.html',
  styleUrl: './registro-mascota.css'
})
export class RegistroMascota implements OnInit {
  modoEdicion = false;
  mascotaId: string | null = null;

  // Datos del formulario
  mascota = {
    nombre: '',
    especie: 'perro',
    raza: '',
    edad: null as number | null,
    peso: null as number | null,
    color: '',
    sexo: 'macho'
  };

  dueno = {
    nombre: '',
    apellido: '',
    telefono: '',
    email: '',
    direccion: ''
  };

  mensajeExito = '';
  mensajeError = '';
  guardando = false;

  constructor(
    private mascotaService: MascotaService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.mascotaId = this.route.snapshot.paramMap.get('id');
    
    if (this.mascotaId) {
      this.modoEdicion = true;
      this.cargarMascota(this.mascotaId);
    }
  }

  cargarMascota(id: string): void {
    const mascotaExistente = this.mascotaService.obtenerMascotaPorId(id);
    
    if (mascotaExistente) {
      this.mascota = {
        nombre: mascotaExistente.nombre,
        especie: mascotaExistente.especie,
        raza: mascotaExistente.raza,
        edad: mascotaExistente.edad,
        peso: mascotaExistente.peso,
        color: mascotaExistente.color,
        sexo: mascotaExistente.sexo || 'macho'
      };

      if (mascotaExistente.dueno) {
        this.dueno = {
          nombre: mascotaExistente.dueno.nombre,
          apellido: mascotaExistente.dueno.apellido,
          telefono: mascotaExistente.dueno.telefono,
          email: mascotaExistente.dueno.email || '',
          direccion: mascotaExistente.dueno.direccion
        };
      }
    } else {
      this.mensajeError = '❌ Mascota no encontrada';
      setTimeout(() => this.router.navigate(['/lista-mascotas']), 2000);
    }
  }

  registrarMascota(): void {
    try {
      if (!this.dueno.nombre || !this.mascota.nombre) {
        this.mensajeError = '❌ Por favor completa los campos obligatorios';
        this.ocultarMensajesDespuesDe(5000);
        return;
      }

      this.guardando = true;

      const duenoData: Dueno = {
        nombre: this.dueno.nombre,
        apellido: this.dueno.apellido,
        telefono: this.dueno.telefono,
        email: this.dueno.email || '',
        direccion: this.dueno.direccion
      };

      const mascotaData: Mascota = {
        id: this.mascotaId || this.generarId(),
        nombre: this.mascota.nombre,
        especie: this.mascota.especie,
        raza: this.mascota.raza,
        edad: this.mascota.edad || 0,
        peso: this.mascota.peso || 0,
        color: this.mascota.color,
        sexo: this.mascota.sexo,
        dueno: duenoData,
        fechaRegistro: new Date(),
        fotoUrl: ''
      };

      if (this.modoEdicion && this.mascotaId) {
        this.mascotaService.actualizarMascota(mascotaData);
        this.mensajeExito = `✅ Mascota "${mascotaData.nombre}" actualizada exitosamente`;
        
        setTimeout(() => {
          this.router.navigate(['/lista-mascotas']);
        }, 2000);

      } else {
        this.mascotaService.guardarMascota(mascotaData);
        this.mensajeExito = `✅ Mascota "${mascotaData.nombre}" registrada exitosamente`;
        this.limpiarFormulario();
      }

      this.ocultarMensajesDespuesDe(5000);

    } catch (error: any) {
      this.mensajeError = `❌ Error: ${error.message}`;
      this.ocultarMensajesDespuesDe(5000);
    } finally {
      this.guardando = false;
    }
  }

  private generarId(): string {
    return 'mascota_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  limpiarFormulario(): void {
    this.mascota = {
      nombre: '',
      especie: 'perro',
      raza: '',
      edad: null,
      peso: null,
      color: '',
      sexo: 'macho'
    };
    
    this.dueno = {
      nombre: '',
      apellido: '',
      telefono: '',
      email: '',
      direccion: ''
    };
  }

  private ocultarMensajesDespuesDe(ms: number): void {
    setTimeout(() => {
      this.mensajeExito = '';
      this.mensajeError = '';
    }, ms);
  }

  cancelar(): void {
    this.router.navigate(['/lista-mascotas']);
  }
}