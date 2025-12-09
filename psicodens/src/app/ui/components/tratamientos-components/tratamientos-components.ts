// TratamientosComponent ts (ej: app/ui/components/tratamientos/tratamientos.component.ts)
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { TratamientoData } from '../../../core/model/tratamiento-data';

import { PacienteData } from '../../../core/model/paciente-data';
import { ProfesionalData } from '../../../core/model/profesional-data';

import { TratamientosService } from '../../../core/service/tratamientos/tratamientos-service';
import { ServicioOdontologicoData } from '../../../core/model/serviciosodontologicos-data';
import { ServicioPsicologicoData } from '../../../core/model/serviciospsicologicos-data';
import { TratamientoDto } from '../../../core/Dto/tratamiento-dto';
import { PacientesService } from '../../../core/service/paciente/paciente-service';
import { ProfesionalesService } from '../../../core/service/profesional/profesional-service';
import { ServiciosOdontologicosService } from '../../../core/service/servicios/odontologicos-service';
import { ServiciosPsicologicosService } from '../../../core/service/servicios/psicologicos-service';

@Component({
  selector: 'app-tratamientos-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tratamientos-components.html',
  styleUrls: ['./tratamientos-components.css'],
})
export class TratamientosComponents implements OnInit {
  tratamientos: TratamientoData[] = []; // Lista de tratamientos
  pacientes: PacienteData[] = []; // Lista de pacientes para select
  profesionales: ProfesionalData[] = []; // Lista de profesionales para select
  serviciosOdontologicos: ServicioOdontologicoData[] = []; // Lista de servicios odontológicos
  serviciosPsicologicos: ServicioPsicologicoData[] = []; // Lista de servicios psicológicos

  // Flags para mostrar formularios
  mostrarFormularioOdontologico: boolean = false;
  mostrarFormularioPsicologico: boolean = false;

  // Objeto para nuevo tratamiento odontológico
  nuevoTratamientoOdontologico: TratamientoDto = {
    fechaInicio: '',
    estado: true,
    observaciones: '',
    profesionalId: 0,
    pacienteId: 0,
    servicioOdontologicoId: 0,
  };

  // Objeto para nuevo tratamiento psicológico
  nuevoTratamientoPsicologico: TratamientoDto = {
    fechaInicio: '',
    estado: true,
    observaciones: '',
    profesionalId: 0,
    pacienteId: 0,
    servicioPsicologicoId: 0,
  };

  constructor(
    private tratamientosService: TratamientosService,
    private pacientesService: PacientesService,
    private profesionalesService: ProfesionalesService,
    private serviciosOdontologicosService: ServiciosOdontologicosService,
    private serviciosPsicologicosService: ServiciosPsicologicosService
  ) {}

  ngOnInit(): void {
    this.listarTratamientos(); // Carga tratamientos
    this.cargarPacientes(); // Carga pacientes
    this.cargarProfesionales(); // Carga profesionales
    this.cargarServiciosOdontologicos(); // Carga servicios odontológicos
    this.cargarServiciosPsicologicos(); // Carga servicios psicológicos
  }

  // Función para listar tratamientos del backend
  listarTratamientos(): void {
    this.tratamientosService.listarTratamientos().subscribe({
      next: (data) => {
        this.tratamientos = data;
        console.log('Tratamientos recibidos:', this.tratamientos);
      },
      error: (err) => {
        console.error('Error al cargar tratamientos:', err);
        alert('Error al conectar con el servidor');
      },
    });
  }

  // Cargar pacientes
  cargarPacientes(): void {
    this.pacientesService.listarPacientes().subscribe({
      next: (data) => {
        this.pacientes = data;
      },
      error: (err) => {
        console.error('Error al cargar pacientes:', err);
      },
    });
  }

  // Cargar profesionales
  cargarProfesionales(): void {
    this.profesionalesService.listarProfesionales().subscribe({
      next: (data) => {
        this.profesionales = data;
      },
      error: (err) => {
        console.error('Error al cargar profesionales:', err);
      },
    });
  }

  // Cargar servicios odontológicos
  cargarServiciosOdontologicos(): void {
    this.serviciosOdontologicosService.listarServicios().subscribe({
      next: (data) => {
        this.serviciosOdontologicos = data;
      },
      error: (err) => {
        console.error('Error al cargar servicios odontológicos:', err);
      },
    });
  }

  // Cargar servicios psicológicos
  cargarServiciosPsicologicos(): void {
    this.serviciosPsicologicosService.listarServicios().subscribe({
      next: (data) => {
        this.serviciosPsicologicos = data;
      },
      error: (err) => {
        console.error('Error al cargar servicios psicológicos:', err);
      },
    });
  }

  // Mostrar formulario odontológico
  mostrarOdontologico(): void {
    this.mostrarFormularioOdontologico = true;
    this.mostrarFormularioPsicologico = false;
  }

  // Mostrar formulario psicológico
  mostrarPsicologico(): void {
    this.mostrarFormularioPsicologico = true;
    this.mostrarFormularioOdontologico = false;
  }

  // Cancelar formulario
  cancelarFormulario(): void {
    this.mostrarFormularioOdontologico = false;
    this.mostrarFormularioPsicologico = false;
    this.limpiarFormularioOdontologico();
    this.limpiarFormularioPsicologico();
  }

  // Registrar tratamiento odontológico
  registrarOdontologico(): void {
    // Validación básica
    if (!this.nuevoTratamientoOdontologico.fechaInicio ||
        !this.nuevoTratamientoOdontologico.profesionalId ||
        !this.nuevoTratamientoOdontologico.pacienteId ||
        !this.nuevoTratamientoOdontologico.servicioOdontologicoId) {
      alert('Por favor completa todos los campos obligatorios para odontológico');
      return;
    }

    this.tratamientosService.registrarTratamiento(this.nuevoTratamientoOdontologico).subscribe({
      next: (tratamiento) => {
        console.log('Tratamiento odontológico registrado:', tratamiento);
        this.listarTratamientos();
        this.cancelarFormulario();
        alert('¡Tratamiento odontológico registrado!');
      },
      error: (err) => {
        console.error('Error al registrar tratamiento odontológico:', err);
        alert('Error al registrar');
      },
    });
  }

  // Registrar tratamiento psicológico
  registrarPsicologico(): void {
    // Validación básica
    if (!this.nuevoTratamientoPsicologico.fechaInicio ||
        !this.nuevoTratamientoPsicologico.profesionalId ||
        !this.nuevoTratamientoPsicologico.pacienteId ||
        !this.nuevoTratamientoPsicologico.servicioPsicologicoId) {
      alert('Por favor completa todos los campos obligatorios para psicológico');
      return;
    }

    this.tratamientosService.registrarTratamiento(this.nuevoTratamientoPsicologico).subscribe({
      next: (tratamiento) => {
        console.log('Tratamiento psicológico registrado:', tratamiento);
        this.listarTratamientos();
        this.cancelarFormulario();
        alert('¡Tratamiento psicológico registrado!');
      },
      error: (err) => {
        console.error('Error al registrar tratamiento psicológico:', err);
        alert('Error al registrar');
      },
    });
  }

  // Culminar tratamiento
  culminar(id: number): void {
    if (confirm('¿Estás seguro de culminar este tratamiento?')) {
      this.tratamientosService.culminarTratamiento(id).subscribe({
        next: (tratamiento) => {
          console.log('Tratamiento culminado:', tratamiento);
          this.listarTratamientos();
          alert('Tratamiento culminado con éxito');
        },
        error: (err) => {
          console.error('Error al culminar tratamiento:', err);
          alert('Error al culminar');
        },
      });
    }
  }

  // Limpiar formulario odontológico
  private limpiarFormularioOdontologico(): void {
    this.nuevoTratamientoOdontologico = {
      fechaInicio: '',
      estado: true,
      observaciones: '',
      profesionalId: 0,
      pacienteId: 0,
      servicioOdontologicoId: 0,
    };
  }

  // Limpiar formulario psicológico
  private limpiarFormularioPsicologico(): void {
    this.nuevoTratamientoPsicologico = {
      fechaInicio: '',
      estado: true,
      observaciones: '',
      profesionalId: 0,
      pacienteId: 0,
      servicioPsicologicoId: 0,
    };
  }
}