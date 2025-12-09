// core/service/profesionales/profesionales-service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ProfesionalData } from '../../model/profesional-data';
import { environment } from '../../../../environments/environments';

@Injectable({
  providedIn: 'root',
})
export class ProfesionalesService {
  private apiUrl = `${environment.apiURL}/profesionales`;

  constructor(private http: HttpClient) {}

  // Función para listar todos los profesionales
  listarProfesionales(): Observable<ProfesionalData[]> {
    return this.http.get<ProfesionalData[]>(this.apiUrl);
  }
}