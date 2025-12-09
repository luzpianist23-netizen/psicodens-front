// core/model/paciente-data.ts
import { PersonaData } from './persona-data'; // Asumiendo que ya existe
import { ProfesionalData } from './profesional-data';

export interface PacienteData {
  id?: number;
  persona: PersonaData;
  profesional?: ProfesionalData | null;
  fechaRegistro: Date;
  tipoPaciente: string;
  estado: boolean;
}