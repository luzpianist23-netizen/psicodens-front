// core/service/usuarios/usuarios-service.ts (crea este archivo si no existe)
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
 // Ajusta la ruta según tu estructura
import { UsuarioData } from '../../model/usuario-data';
import { environment } from '../../../../environments/environments';

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {
  private apiUrl = `${environment.apiURL}/usuarios`; // Asumiendo que el endpoint base es /api/usuarios, ajusta si es diferente

  constructor(private http: HttpClient) {}

  // Función para registrar un nuevo usuario
  registrarUsuario(usuario: UsuarioData): Observable<UsuarioData> {
    return this.http.post<UsuarioData>(`${this.apiUrl}/registrar`, usuario);
  }
}