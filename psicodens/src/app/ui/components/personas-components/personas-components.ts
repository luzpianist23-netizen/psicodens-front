// personas-components.ts (actualizado)
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Necesario para ngModel
import { PersonasService } from '../../../core/service/Personas/personas-service';
 // Importa el nuevo servicio
import { PersonaData } from '../../../core/model/persona-data';
import { UsuarioData } from '../../../core/model/usuario-data';
import { UsuariosService } from '../../../core/service/Usuario/usuario-service';

@Component({
  selector: 'app-personas-components',
  standalone: true,
  imports: [
    CommonModule,   // Para *ngFor, *ngIf, etc.
    FormsModule     // Para [(ngModel)] y formularios
  ],
  templateUrl: './personas-components.html',
  styleUrls: ['./personas-components.css'],
})
export class PersonasComponents implements OnInit {
  personas: PersonaData[] = []; // Lista de personas
  nuevaPersona: PersonaData = { // Formulario para nueva persona
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    cedula: '',
    email: '',
    telefono: '',
    direccion: '',
    fechaNacimiento: undefined,
    genero: '',
    fotoPerfil: '',
    activo: true,
  };

  mostrarFormularioUsuario: boolean = false; // Flag para mostrar/ocultar formulario de usuario
  personaSeleccionadaId?: number; // ID de la persona seleccionada para asignar usuario
  nuevoUsuario: UsuarioData = { // Formulario para nuevo usuario
    username: '',
    passwordHash: '',
    persona: {
    id: 0,
    nombre: '',
    apellidoPaterno: '',
    cedula: '',
    email: ''
  } // Se setea con el ID seleccionado
  };

  constructor(
    private personasService: PersonasService,
    private usuariosService: UsuariosService // Inyecta el servicio de usuarios
  ) {}

  ngOnInit(): void {
    this.listar(); // Carga las personas al iniciar
  }

  // Listar todas las personas desde el backend
  listar(): void {
    this.personasService.listarPersonas().subscribe({
      next: (data) => {
        this.personas = data;
        console.log('Personas recibidas del backend:', this.personas);
      },
      error: (err) => {
        console.error('Error al cargar personas:', err);
        alert('Error al conectar con el servidor');
      },
    });
  }

  // Registrar nueva persona
  registrar(): void {
    // Validación básica
    if (!this.nuevaPersona.nombre || 
        !this.nuevaPersona.apellidoPaterno || 
        !this.nuevaPersona.cedula || 
        !this.nuevaPersona.email) {
      alert('Por favor completa los campos obligatorios');
      return;
    }

    this.personasService.registrarPersona(this.nuevaPersona).subscribe({
      next: (persona) => {
        console.log('Persona registrada con éxito:', persona);
        this.listar(); // Refresca la lista
        this.limpiarFormularioPersona();
        alert('¡Persona registrada correctamente!');
      },
      error: (err) => {
        console.error('Error al registrar persona:', err);
        alert('Error al registrar la persona');
      },
    });
  }

  // Limpiar el formulario de persona después de registrar
  private limpiarFormularioPersona(): void {
    this.nuevaPersona = {
      nombre: '',
      apellidoPaterno: '',
      apellidoMaterno: '',
      cedula: '',
      email: '',
      telefono: '',
      direccion: '',
      fechaNacimiento: undefined,
      genero: '',
      fotoPerfil: '',
      activo: true,
    };
  }

  // Seleccionar persona y mostrar formulario de usuario
  seleccionarPersonaParaUsuario(id: number): void {
  const persona = this.personas.find(p => p.id === id);

  if (!persona) {
    alert("Persona no encontrada");
    return;
  }

  this.nuevoUsuario.persona = persona;  // ← Asignas la persona completa
  this.personaSeleccionadaId = id;
  this.mostrarFormularioUsuario = true;
}


  // Registrar nuevo usuario para la persona seleccionada
  registrarUsuario(): void {
    // Validación básica
    if (!this.nuevoUsuario.username || !this.nuevoUsuario.passwordHash) {
      alert('Por favor completa username y contraseña');
      return;
    }

    if (!this.personaSeleccionadaId) {
      alert('No se ha seleccionado una persona');
      return;
    }

    this.usuariosService.registrarUsuario(this.nuevoUsuario).subscribe({
      next: (usuario) => {
        console.log('Usuario registrado con éxito:', usuario);
        this.mostrarFormularioUsuario = false; // Oculta el formulario
        this.limpiarFormularioUsuario();
        this.listar(); // Refresca la lista de personas (por si afecta visualmente)
        alert('¡Usuario asignado correctamente!');
      },
      error: (err) => {
        console.error('Error al registrar usuario:', err);
        alert('Error al asignar usuario');
      },
    });
  }

  // Limpiar el formulario de usuario después de registrar
  private limpiarFormularioUsuario(): void {
    this.nuevoUsuario = {
      username: '',
      passwordHash: '',
       persona: {
    id: 0,
    nombre: '',
    apellidoPaterno: '',
    cedula: '',
    email: ''
  }
    };
  }

  // Cancelar asignación de usuario
  cancelarAsignacion(): void {
    this.mostrarFormularioUsuario = false;
    this.limpiarFormularioUsuario();
  }
    // Método auxiliar para mostrar el nombre de la persona en el modal
  obtenerNombrePersona(id?: number): string {
    if (!id) return 'Persona desconocida';
    const persona = this.personas.find(p => p.id === id);
    if (!persona) return 'Persona no encontrada';
    return `${persona.nombre} ${persona.apellidoPaterno} ${persona.apellidoMaterno || ''}`.trim();
  }
}