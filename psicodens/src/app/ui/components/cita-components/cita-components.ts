// app/ui/components/cita-components/cita-components.ts (corregido con listado usando CitaResponseData)
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CitaResponseData } from '../../../core/model/cita-response-data';
import { CitaData } from '../../../core/model/cita-data';
import { PersonaData } from '../../../core/model/persona-data';
import { PacienteData } from '../../../core/model/paciente-data';
import { ProfesionalData } from '../../../core/model/profesional-data';
import { RecepcionistaData } from '../../../core/model/recepcionista-data';
import { CitasService } from '../../../core/service/cita/cita-service';
import { PersonasService } from '../../../core/service/Personas/personas-service';
import { PacientesService } from '../../../core/service/paciente/paciente-service';
import { ProfesionalesService } from '../../../core/service/profesional/profesional-service';
import { RecepcionistasService } from '../../../core/service/recepcionista/recepcionista-service';



@Component({
  selector: 'app-citas-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cita-components.html',
  styleUrls: ['./cita-components.css'],
})
export class CitasComponents implements OnInit {
  citas: CitaResponseData[] = []; // Lista de citas (usando el nuevo DTO con datos completos)
  personasLibres: PersonaData[] = []; // Personas para consulta inicial
  pacientes: PacienteData[] = []; // Pacientes para citas
  profesionales: ProfesionalData[] = []; // Profesionales
  recepcionistas: RecepcionistaData[] = []; // Recepcionistas

  // Flags para formularios
  mostrarFormularioInicial: boolean = false;
  mostrarFormularioPaciente: boolean = false;

  // Datos para formulario consulta inicial
  nuevaCitaInicial: CitaData = {
    fecha: '',
    hora: '',
    personaId: 0,
    profesionalId: 0,
    recepcionistaId: 0,
  };

  // Datos para formulario cita paciente
  nuevaCitaPaciente: CitaData = {
    fecha: '',
    hora: '',
    pacienteId: 0,
    profesionalId: 0,
    recepcionistaId: 0,
    tratamientoId: 0, // Opcional, si se selecciona
  };

  // Horas disponibles
  horasDisponibles: string[] = [];

  constructor(
    private citasService: CitasService,
    private personasService: PersonasService,
    private pacientesService: PacientesService,
    private profesionalesService: ProfesionalesService,
    private recepcionistasService: RecepcionistasService
  ) {}

  ngOnInit(): void {
    this.cargarListas(); // Carga todas las listas
    this.listarCitas(); // Carga citas
  }

  // Cargar listas iniciales
  private cargarListas(): void {
    this.personasService.listarPersonasLibres().subscribe(data => this.personasLibres = data);
    this.pacientesService.listarPacientes().subscribe(data => this.pacientes = data);
    this.profesionalesService.listarProfesionales().subscribe(data => this.profesionales = data);
    this.recepcionistasService.listarRecepcionistas().subscribe(data => this.recepcionistas = data);
  }

  // Listar citas (corregido para usar CitaResponseData)
  listarCitas(): void {
    this.citasService.listarCitas().subscribe({
      next: (data) => {
        this.citas = data;
        console.log('Citas recibidas:', this.citas);
      },
      error: (err) => {
        console.error('Error al cargar citas:', err);
        alert('Error al conectar con el servidor');
      },
    });
  }

  // Mostrar formulario consulta inicial
  mostrarInicial(): void {
    this.mostrarFormularioInicial = true;
    this.mostrarFormularioPaciente = false;
    this.nuevaCitaInicial = { fecha: '', hora: '', personaId: 0, profesionalId: 0, recepcionistaId: 0 };
  }

  // Mostrar formulario cita paciente
  mostrarPaciente(): void {
    this.mostrarFormularioPaciente = true;
    this.mostrarFormularioInicial = false;
    this.nuevaCitaPaciente = { fecha: '', hora: '', pacienteId: 0, profesionalId: 0, recepcionistaId: 0, tratamientoId: 0 };
  }

  // Cancelar formulario
  cancelarFormulario(): void {
    this.mostrarFormularioInicial = false;
    this.mostrarFormularioPaciente = false;
    this.horasDisponibles = [];
  }

  // Manejar cambio de profesional para consulta inicial
  onProfesionalChangeInicial(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const profesionalId = target.value;
    this.cargarHorasDisponibles(profesionalId, this.nuevaCitaInicial.fecha);
  }

  // Manejar cambio de profesional para cita paciente
  onProfesionalChangePaciente(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const profesionalId = target.value;
    this.cargarHorasDisponibles(profesionalId, this.nuevaCitaPaciente.fecha);
  }

  // Cargar horas disponibles (corregido para manejar string)
  cargarHorasDisponibles(profesionalId: string, fecha: string | Date): void {
    const profId = Number(profesionalId);
    const fechaStr = typeof fecha === 'string' ? fecha : fecha.toISOString().split('T')[0];
    if (profId && fechaStr) {
      this.citasService.obtenerHorasDisponibles(profId, fechaStr).subscribe({
        next: (horas) => {
          this.horasDisponibles = horas;
        },
        error: (err) => {
          console.error('Error al cargar horas:', err);
          this.horasDisponibles = [];
        },
      });
    }
  }

  // Registrar cita inicial
  registrarInicial(): void {
    if (!this.nuevaCitaInicial.fecha || !this.nuevaCitaInicial.hora || !this.nuevaCitaInicial.personaId || !this.nuevaCitaInicial.profesionalId || !this.nuevaCitaInicial.recepcionistaId) {
      alert('Completa todos los campos');
      return;
    }
    this.citasService.registrarCita(this.nuevaCitaInicial).subscribe({
      next: () => {
        this.listarCitas();
        this.cancelarFormulario();
        alert('Cita inicial registrada');
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Error al registrar');
      },
    });
  }

  // Registrar cita paciente
  registrarPacienteCita(): void {
    if (!this.nuevaCitaPaciente.fecha || !this.nuevaCitaPaciente.hora || !this.nuevaCitaPaciente.pacienteId || !this.nuevaCitaPaciente.profesionalId || !this.nuevaCitaPaciente.recepcionistaId) {
      alert('Completa todos los campos');
      return;
    }
    this.citasService.registrarCita(this.nuevaCitaPaciente).subscribe({
      next: () => {
        this.listarCitas();
        this.cancelarFormulario();
        alert('Cita de paciente registrada');
      },
      error: (err) => {
        console.error('Error:', err);
        alert('Error al registrar');
      },
    });
  }

  // Cancelar cita
  cancelarCita(id: number): void {
    if (confirm('¿Cancelar cita?')) {
      this.citasService.cancelarCita(id).subscribe({
        next: () => {
          this.listarCitas();
          alert('Cita cancelada');
        },
        error: (err) => {
          console.error('Error:', err);
          alert('Error al cancelar');
        },
      });
    }
  }

  // Eliminar cita
  eliminarCita(id: number): void {
    if (confirm('¿Eliminar cita?')) {
      this.citasService.eliminarCita(id).subscribe({
        next: () => {
          this.listarCitas();
          alert('Cita eliminada');
        },
        error: (err) => {
          console.error('Error:', err);
          alert('Error al eliminar');
        },
      });
    }
  }
}