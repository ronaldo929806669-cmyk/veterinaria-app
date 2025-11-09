import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./components/home/home').then(c => c.HomeComponent)
  },
  { 
    path: 'registro', 
    loadComponent: () => import('./components/registro-mascota/registro-mascota').then(c => c.RegistroMascota)
  },
  { 
    path: 'citas', 
    loadComponent: () => import('./components/agenda-citas/agenda-citas.component').then(c => c.AgendaCitasComponent)
  },
  { 
    path: 'historial', 
    loadComponent: () => import('./components/historial-mascota/historial-mascota.component').then(c => c.HistorialMascotaComponent)
  },
  { 
    path: 'mascotas', 
    loadComponent: () => import('./components/lista-mascotas/lista-mascotas.component').then(c => c.ListaMascotas)
  },
  { 
    path: 'informes', 
    loadComponent: () => import('./components/home/home').then(c => c.HomeComponent)
  },
  { path: '**', redirectTo: '' }
];