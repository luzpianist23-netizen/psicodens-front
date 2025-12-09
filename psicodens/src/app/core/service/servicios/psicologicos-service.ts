// core/service/servicios-psicologicos/servicios-psicologicos-service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environments';
import { ServicioPsicologicoData } from '../../model/serviciospsicologicos-data';


@Injectable({
  providedIn: 'root',
})
export class ServiciosPsicologicosService {
  private apiUrl = `${environment.apiURL}/serviciosPsicologicos`;

  constructor(private http: HttpClient) {}

  // Función para listar todos los servicios psicológicos
  listarServicios(): Observable<ServicioPsicologicoData[]> {
    return this.http.get<ServicioPsicologicoData[]>(this.apiUrl);
  }

  // Función para registrar un nuevo servicio psicológico
  registrarServicio(servicio: ServicioPsicologicoData): Observable<ServicioPsicologicoData> {
    return this.http.post<ServicioPsicologicoData>(this.apiUrl, servicio);
  }
}