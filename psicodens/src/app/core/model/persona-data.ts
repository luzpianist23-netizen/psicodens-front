// persona-data.ts
// Interfaz que refleja el modelo de Persona del backend, con fechas como Date
export interface PersonaData {
  id?: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno?: string;
  cedula: string;
  email: string;
  telefono?: string;
  direccion?: string;
  fechaNacimiento?: Date;
  genero?: string;
  fotoPerfil?: string;
  fechaRegistro?: Date;
  activo?: boolean;
  // Nota: No incluimos 'usuario' ya que no se menciona en las operaciones básicas de listar/registrar
}