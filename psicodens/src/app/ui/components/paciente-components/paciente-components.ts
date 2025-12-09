// PacienteComponent ts (actualizado con registro)
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Para ngModel en el formulario

import { PacienteData } from '../../../core/model/paciente-data';
import { PersonaData } from '../../../core/model/persona-data';
import { ProfesionalData } from '../../../core/model/profesional-data';
import { PacientesService } from '../../../core/service/paciente/paciente-service';
import { PersonasService } from '../../../core/service/Personas/personas-service';
import { ProfesionalesService } from '../../../core/service/profesional/profesional-service';
 // Servicio de profesionales

@Component({
  selector: 'app-paciente-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './paciente-components.html',
  styleUrls: ['./paciente-components.css'],
})
export class PacienteComponent implements OnInit {
  pacientes: PacienteData[] = []; // Lista de pacientes
  personasLibres: PersonaData[] = []; // Lista de personas libres para select
  profesionales: ProfesionalData[] = []; // Lista de profesionales para select

  nuevoPaciente: any = { // Objeto para nuevo paciente (usamos any para simplicidad, pero solo enviamos IDs)
    persona: { id: null },
    profesional: { id: null },
    tipoPaciente: '',
    estado: true,
  };

  tiposPaciente: string[] = ['Odontológico', 'Psicológico']; // Opciones fijas para tipo de paciente

  constructor(
    private pacientesService: PacientesService,
    private personasService: PersonasService,
    private profesionalesService: ProfesionalesService
  ) {}

  ngOnInit(): void {
    this.listar(); // Carga pacientes
    this.cargarPersonasLibres(); // Carga personas libres
    this.cargarProfesionales(); // Carga profesionales
  }

  // Función para listar pacientes del backend
  listar(): void {
    this.pacientesService.listarPacientes().subscribe({
      next: (data) => {
        this.pacientes = data;
        console.log('Pacientes recibidos:', this.pacientes);
      },
      error: (err) => {
        console.error('Error al cargar pacientes:', err);
        alert('Error al conectar con el servidor');
      },
    });
  }

  // Cargar personas libres (sin paciente ni usuario)
  cargarPersonasLibres(): void {
    this.personasService.listarPersonasLibres().subscribe({
      next: (data) => {
        this.personasLibres = data;
        console.log('Personas libres recibidas:', this.personasLibres);
      },
      error: (err) => {
        console.error('Error al cargar personas libres:', err);
        alert('Error al cargar personas libres');
      },
    });
  }

  // Cargar profesionales
  cargarProfesionales(): void {
    this.profesionalesService.listarProfesionales().subscribe({
      next: (data) => {
        this.profesionales = data;
        console.log('Profesionales recibidos:', this.profesionales);
      },
      error: (err) => {
        console.error('Error al cargar profesionales:', err);
        alert('Error al cargar profesionales');
      },
    });
  }

  // Registrar nuevo paciente
  registrar(): void {
    // Validación básica
    if (!this.nuevoPaciente.persona.id || !this.nuevoPaciente.profesional.id || !this.nuevoPaciente.tipoPaciente) {
      alert('Por favor selecciona una persona, un profesional y un tipo de paciente');
      return;
    }

    this.pacientesService.registrarPaciente(this.nuevoPaciente).subscribe({
      next: (paciente) => {
        console.log('Paciente registrado con éxito:', paciente);
        this.listar(); // Refresca la lista
        this.limpiarFormulario();
        alert('¡Paciente registrado correctamente!');
      },
      error: (err) => {
        console.error('Error al registrar paciente:', err);
        alert('Error al registrar el paciente');
      },
    });
  }

  // Limpiar el formulario después de registrar
  private limpiarFormulario(): void {
    this.nuevoPaciente = {
      persona: { id: null },
      profesional: { id: null },
      tipoPaciente: '',
      estado: true,
    };
  }
}