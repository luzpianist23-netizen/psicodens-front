// core/service/tratamientos/tratamientos-service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environments';
import { TratamientoData } from '../../model/tratamiento-data';
import { TratamientoDto } from '../../Dto/tratamiento-dto';


@Injectable({
  providedIn: 'root',
})
export class TratamientosService {
  private apiUrl = `${environment.apiURL}/tratamientos`;

  constructor(private http: HttpClient) {}

  // Función para listar todos los tratamientos
  listarTratamientos(): Observable<TratamientoData[]> {
    return this.http.get<TratamientoData[]>(this.apiUrl);
  }

  // Función para registrar un nuevo tratamiento
  registrarTratamiento(dto: TratamientoDto): Observable<TratamientoData> {
    return this.http.post<TratamientoData>(this.apiUrl, dto);
  }

  // Función para culminar un tratamiento
  culminarTratamiento(id: number): Observable<TratamientoData> {
    return this.http.put<TratamientoData>(`${this.apiUrl}/${id}/culminar`, {});
  }
}