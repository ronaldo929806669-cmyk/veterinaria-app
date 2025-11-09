// Este archivo ya lo tienes correcto
export interface Dueno {
  nombre: string;
  apellido: string;
  telefono: string;
  email?: string;
  direccion: string;
}

export interface Mascota {
  id: string;
  nombre: string;
  especie: string;
  raza: string;
  edad: number;
  peso: number;
  color: string;
  sexo?: string;
  duenoId?: string;
  dueno: Dueno;           // ✅ Dueño como objeto completo
  fechaRegistro: Date;
  fotoUrl?: string;
}