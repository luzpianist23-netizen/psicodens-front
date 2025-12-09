// core/model/tratamiento-dto.ts (para el body del POST)
export interface TratamientoDto {
  fechaInicio: Date | string;
  fechaFin?: Date | string | null;
  estado: boolean;
  observaciones?: string;
  profesionalId: number;
  pacienteId: number;
  servicioOdontologicoId?: number | null;
  servicioPsicologicoId?: number | null;
  historialOdontologicoId?: number | null;
}