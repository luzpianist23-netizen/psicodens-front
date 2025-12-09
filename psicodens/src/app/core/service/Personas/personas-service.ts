// personas.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environments';
import { PersonaData } from '../../model/persona-data';
// Ajusta la ruta según tu estructura

@Injectable({
  providedIn: 'root',
})
export class PersonasService {
  private apiUrl = `${environment.apiURL}/personas`; // URL base para las APIs de personas

  constructor(private http: HttpClient) {}

  // Función para listar todas las personas
  listarPersonas(): Observable<PersonaData[]> {
    return this.http.get<PersonaData[]>(this.apiUrl);
  }

  // Función para registrar una nueva persona
  registrarPersona(persona: PersonaData): Observable<PersonaData> {
    return this.http.post<PersonaData>(this.apiUrl, persona);
  }
  //  NUEVO: Listar personas activas que no son pacientes ni tienen usuario
  listarPersonasLibres(): Observable<PersonaData[]> {
    return this.http.get<PersonaData[]>(`${this.apiUrl}/libres`);
  }
}