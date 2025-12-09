// core/model/cita-response-data.ts
export interface PersonaDto {
  id: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno?: string;
  cedula: string;
  email: string;
}

export interface UsuarioDto {
  id: number;
  username: string;
  persona: PersonaDto;
}

export interface ProfesionalDto {
  id: number;
  matriculaProfesional: string;
  descripcion?: string;
  activo: boolean;
  usuario: UsuarioDto;
}

export interface RecepcionistaDto {
  id: number;
  activo: boolean;
  usuario: UsuarioDto;
}

export interface PacienteDto {
  id: number;
  tipoPaciente: string;
  persona: PersonaDto;
}

export interface TratamientoResponseDto {
  id: number;
  fechaInicio: string;
  fechaFin?: string | null;
  estado: boolean;
  observaciones?: string;
}

export interface CitaResponseData {
  id: number;
  fecha: string;
  hora: string;
  estado: string;
  persona?: PersonaDto | null;
  paciente?: PacienteDto | null;
  tratamiento?: TratamientoResponseDto | null;
  profesional: ProfesionalDto;
  recepcionista: RecepcionistaDto;
}