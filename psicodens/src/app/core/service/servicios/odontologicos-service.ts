// core/service/servicios-odontologicos/servicios-odontologicos-service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environments';
import { ServicioOdontologicoData } from '../../model/serviciosodontologicos-data';


@Injectable({
  providedIn: 'root',
})
export class ServiciosOdontologicosService {
  private apiUrl = `${environment.apiURL}/serviciosOdontologicos`;

  constructor(private http: HttpClient) {}

  // Función para listar todos los servicios odontológicos
  listarServicios(): Observable<ServicioOdontologicoData[]> {
    return this.http.get<ServicioOdontologicoData[]>(this.apiUrl);
  }

  // Función para registrar un nuevo servicio odontológico
  registrarServicio(servicio: ServicioOdontologicoData): Observable<ServicioOdontologicoData> {
    return this.http.post<ServicioOdontologicoData>(this.apiUrl, servicio);
  }
}