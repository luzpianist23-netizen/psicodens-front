// core/service/recepcionistas/recepcionistas-service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { RecepcionistaData } from '../../model/recepcionista-data';
import { environment } from '../../../../environments/environments';

@Injectable({
  providedIn: 'root',
})
export class RecepcionistasService {
  private apiUrl = `${environment.apiURL}/recepcionistas`;

  constructor(private http: HttpClient) {}

  // Función para listar todos los recepcionistas
  listarRecepcionistas(): Observable<RecepcionistaData[]> {
    return this.http.get<RecepcionistaData[]>(this.apiUrl);
  }
}