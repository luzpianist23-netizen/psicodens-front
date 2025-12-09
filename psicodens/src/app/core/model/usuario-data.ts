import { PersonaData } from "./persona-data";

// core/model/usuario-data.ts (crea este archivo si no existe)
export interface UsuarioData {
  id?: number;
  username: string;
  passwordHash: string; // En frontend enviamos la contraseña plana; backend la hasheará si es necesario
  activo?: boolean;
  fechaRegistro?: Date;
  ultimoLogin?: Date;
  ipUltimoAcceso?: string;
  intentosFallidos?: number;
  verificacion2fa?: boolean;
  tokenRecuperacion?: string;
  persona:  PersonaData; // Solo enviamos el ID de la persona
}