// core/model/tratamiento-saldo-data.ts (para la respuesta de tratamientos con saldo)
export interface TratamientoSaldoData {
  idTratamiento: number;
  paciente: string;
  servicio: string;
  tipoServicio: string;
  precio: number;
  totalPagado: number;
  saldoPendiente: number;
  pagado: boolean;
}