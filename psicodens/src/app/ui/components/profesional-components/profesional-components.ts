// ProfesionalComponent ts (ej: app/ui/components/profesional/profesional.component.ts)
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProfesionalData } from '../../../core/model/profesional-data';
import { ProfesionalesService } from '../../../core/service/profesional/profesional-service';

@Component({
  selector: 'app-profesional-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profesional-components.html',
  styleUrls: ['./profesional-components.css'],
})
export class ProfesionalComponent implements OnInit {
  profesionales: ProfesionalData[] = [];

  constructor(private profesionalesService: ProfesionalesService) {}

  ngOnInit(): void {
    this.listar();
  }

  // Función para listar profesionales del backend
  listar(): void {
    this.profesionalesService.listarProfesionales().subscribe({
      next: (data) => {
        this.profesionales = data;
        console.log('Profesionales recibidos:', this.profesionales);
      },
      error: (err) => {
        console.error('Error al cargar profesionales:', err);
        alert('Error al conectar con el servidor');
      },
    });
  }
}