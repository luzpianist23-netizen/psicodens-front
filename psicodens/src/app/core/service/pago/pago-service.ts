// core/service/pagos/pagos-service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environments';
import { PagoData } from '../../model/pago-data';
import { TratamientoSaldoData } from '../../model/tratamiento-saldo-data';

@Injectable({
  providedIn: 'root',
})
export class PagosService {
  private apiUrl = `${environment.apiURL}/pagos`;

  constructor(private http: HttpClient) {}

  // Función para listar tratamientos activos con saldo
  listarTratamientosConSaldo(): Observable<TratamientoSaldoData[]> {
    return this.http.get<TratamientoSaldoData[]>(`${this.apiUrl}/tratamientosActivos`);
  }

  // Función para registrar un pago
  registrarPago(body: { tratamientoId: number; recepcionistaId: number; monto: number }): Observable<any> {
    return this.http.post<any>(this.apiUrl, body);
  }

  // Función para listar pagos por tratamiento
  listarPagosPorTratamiento(id: number): Observable<{ pagos: PagoData[]; totalPagado: number }> {
    return this.http.get<{ pagos: PagoData[]; totalPagado: number }>(`${this.apiUrl}/tratamiento/${id}`);
  }
}