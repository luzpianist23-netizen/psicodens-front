// core/service/citas/citas-service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environments';
import { CitaData } from '../../model/cita-data';
import { CitaResponseData } from '../../model/cita-response-data';

@Injectable({
  providedIn: 'root',
})
export class CitasService {
  private apiUrl = `${environment.apiURL}/citas`;

  constructor(private http: HttpClient) {}

  listarCitas(): Observable<CitaResponseData[]> {
    return this.http.get<CitaResponseData[]>(this.apiUrl);
  }

  registrarCita(cita: CitaData): Observable<CitaData> {
    return this.http.post<CitaData>(this.apiUrl, cita);
  }

  cancelarCita(id: number): Observable<CitaData> {
    return this.http.put<CitaData>(`${this.apiUrl}/cancelar/${id}`, {});
  }

  eliminarCita(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  obtenerHorasDisponibles(profesionalId: number, fecha: string): Observable<string[]> {
    const params = new HttpParams()
      .set('profesionalId', profesionalId.toString())
      .set('fecha', fecha);
    return this.http.get<string[]>(`${this.apiUrl}/disponibles`, { params });
  }
}