// core/service/paciente/paciente-service.ts (actualizado con método de registro)
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environments';
import { PacienteData } from '../../model/paciente-data';

@Injectable({
  providedIn: 'root',
})
export class PacientesService {
  private apiUrl = `${environment.apiURL}/pacientes`;

  constructor(private http: HttpClient) {}

  // Función para listar todos los pacientes
  listarPacientes(): Observable<PacienteData[]> {
    return this.http.get<PacienteData[]>(this.apiUrl);
  }

  // Función para registrar un nuevo paciente
  registrarPaciente(paciente: PacienteData): Observable<PacienteData> {
    return this.http.post<PacienteData>(this.apiUrl, paciente);
  }
}