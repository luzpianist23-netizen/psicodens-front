// core/model/profesional-data.ts
import { UsuarioData } from './usuario-data'; // Asumiendo que ya existe

export interface ProfesionalData {
  id?: number;
  matriculaProfesional: string;
  descripcion?: string;
  activo: boolean;
  usuario: UsuarioData;
}