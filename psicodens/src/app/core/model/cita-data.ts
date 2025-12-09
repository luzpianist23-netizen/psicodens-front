// core/model/cita-data.ts
export interface CitaData {
  id?: number;
  fecha: string;
  hora: string;
  estado?: string;
  pacienteId?: number | null;
  personaId?: number | null;
  profesionalId: number;
  recepcionistaId: number;
  tratamientoId?: number | null;
}