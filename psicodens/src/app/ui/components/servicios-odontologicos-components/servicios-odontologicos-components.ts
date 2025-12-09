// ServiciosOdontologicosComponent ts (ej: app/ui/components/servicios-odontologicos/servicios-odontologicos.component.ts)
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Para ngModel en el formulario
import { ServiciosOdontologicosService } from '../../../core/service/servicios/odontologicos-service';
import { ServicioOdontologicoData } from '../../../core/model/serviciosodontologicos-data';


@Component({
  selector: 'app-servicios-odontologicos-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './servicios-odontologicos-components.html',
  styleUrls: ['./servicios-odontologicos-components.css'],
})
export class ServiciosOdontologicosComponents implements OnInit {
  servicios: ServicioOdontologicoData[] = []; // Lista de servicios

  nuevoServicio: ServicioOdontologicoData = { // Objeto para nuevo servicio
    nombre: '',
    precio: 0,
    activo: true,
  };

  constructor(private serviciosService: ServiciosOdontologicosService) {}

  ngOnInit(): void {
    this.listar(); // Carga los servicios al iniciar
  }

  // Función para listar servicios del backend
  listar(): void {
    this.serviciosService.listarServicios().subscribe({
      next: (data) => {
        this.servicios = data;
        console.log('Servicios odontológicos recibidos:', this.servicios);
      },
      error: (err) => {
        console.error('Error al cargar servicios odontológicos:', err);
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
        console.log('Servicio odontológico registrado con éxito:', servicio);
        this.listar(); // Refresca la lista
        this.limpiarFormulario();
        alert('¡Servicio registrado correctamente!');
      },
      error: (err) => {
        console.error('Error al registrar servicio odontológico:', err);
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