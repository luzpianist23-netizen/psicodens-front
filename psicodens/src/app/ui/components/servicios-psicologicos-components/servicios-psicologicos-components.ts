// ServiciosPsicologicosComponent ts (ej: app/ui/components/servicios-psicologicos/servicios-psicologicos.component.ts)
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Para ngModel en el formulario
import { ServicioPsicologicoData } from '../../../core/model/serviciospsicologicos-data';
import { ServiciosPsicologicosService } from '../../../core/service/servicios/psicologicos-service';



@Component({
  selector: 'app-servicios-psicologicos-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './servicios-psicologicos-components.html',
  styleUrls: ['./servicios-psicologicos-components.css'],
})
export class ServiciosPsicologicosComponents implements OnInit {
  servicios: ServicioPsicologicoData[] = []; // Lista de servicios

  nuevoServicio: ServicioPsicologicoData = { // Objeto para nuevo servicio
    nombre: '',
    precio: 0,
    activo: true,
  };

  constructor(private serviciosService: ServiciosPsicologicosService) {}

  ngOnInit(): void {
    this.listar(); // Carga los servicios al iniciar
  }

  // Función para listar servicios del backend
  listar(): void {
    this.serviciosService.listarServicios().subscribe({
      next: (data) => {
        this.servicios = data;
        console.log('Servicios psicológicos recibidos:', this.servicios);
      },
      error: (err) => {
        console.error('Error al cargar servicios psicológicos:', err);
        alert('Error al conectar con el servidor');
      },
    });
  }

  // Registrar nuevo servicio
  registrar(): void {
    // Validación básica
    if (!this.nuevoServicio.nombre || this.nuevoServicio.precio <= 0) {
      alert('Por favor completa el nombre y un precio válido');
      return;
    }

    this.serviciosService.registrarServicio(this.nuevoServicio).subscribe({
      next: (servicio) => {
        console.log('Servicio psicológico registrado con éxito:', servicio);
        this.listar(); // Refresca la lista
        this.limpiarFormulario();
        alert('¡Servicio registrado correctamente!');
      },
      error: (err) => {
        console.error('Error al registrar servicio psicológico:', err);
        alert('Error al registrar el servicio');
      },
    });
  }

  // Limpiar el formulario después de registrar
  private limpiarFormulario(): void {
    this.nuevoServicio = {
      nombre: '',
      precio: 0,
      activo: true,
    };
  }
}