// src/app/components/home/home.ts
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MascotaService } from '../../services/mascota.service';
import { CitaService } from '../../services/cita.service';
import { HistorialService } from '../../services/historial.service';
import { DuenoService } from '../../services/dueno.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {
  totalMascotas = 0;
  totalDuenos = 0;
  citasPendientes = 0;
  citasHoy = 0;

  constructor(
    private mascotaService: MascotaService,
    private citaService: CitaService,
    private historialService: HistorialService,
    private duenoService: DuenoService
  ) {}

  ngOnInit(): void {
    this.cargarEstadisticas();
  }

  cargarEstadisticas(): void {
    this.totalMascotas = this.mascotaService.obtenerTodasLasMascotas().length;
    this.totalDuenos = this.duenoService.obtenerDuenos().length;
    this.citasPendientes = this.citaService.obtenerCitasPorEstado("pendiente").length;
    
    // ✅ SOLUCIÓN: Usar objeto Date
    const hoy = new Date();
    this.citasHoy = this.citaService.obtenerCitasPorFecha(hoy).length;
    
    // O más simple:
    // this.citasHoy = this.citaService.obtenerCitasHoy().length;
  }
}