import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink], // ← ¡IMPORTANTE! RouterLink debe estar aquí
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'VetCare';
  
  totalMascotas = 2;
  citasPendientes = 0;
  totalDueños = 0;
  citasHoy = 0;
}