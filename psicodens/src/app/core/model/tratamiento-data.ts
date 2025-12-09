// core/model/tratamiento-data.ts
import { PacienteData } from './paciente-data';
import { ProfesionalData } from './profesional-data';
import { ServicioOdontologicoData } from './serviciosodontologicos-data';
import { ServicioPsicologicoData } from './serviciospsicologicos-data';


export interface TratamientoData {
  id?: number;
  fechaInicio: Date | string;
  fechaFin?: Date | string | null;
  estado: boolean;
  observaciones?: string;
  profesional: ProfesionalData;
  paciente: PacienteData;
  servicioOdontologico?: ServicioOdontologicoData | null;
  servicioPsicologico?: ServicioPsicologicoData | null;
}