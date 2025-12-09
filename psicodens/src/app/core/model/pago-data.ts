// core/model/pago-data.ts
import { TratamientoData } from './tratamiento-data';
import { RecepcionistaData } from './recepcionista-data';

export interface PagoData {
  id?: number;
  tratamiento: TratamientoData;
  recepcionista: RecepcionistaData;
  monto: number;
  fecha: Date | string;
  estado: boolean;
}