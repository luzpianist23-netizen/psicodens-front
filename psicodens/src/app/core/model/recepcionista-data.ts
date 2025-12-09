// core/model/recepcionista-data.ts
import { UsuarioData } from './usuario-data'; // Asumiendo que ya existe

export interface RecepcionistaData {
  id?: number;
  usuario: UsuarioData;
  fechaContratacion?: Date;
  turno?: string;
  activo: boolean;
  observaciones?: string;
}