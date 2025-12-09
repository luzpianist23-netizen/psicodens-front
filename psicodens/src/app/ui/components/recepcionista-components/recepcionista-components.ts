// RecepcionistaComponent ts (ej: app/ui/components/recepcionista/recepcionista.component.ts)
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RecepcionistaData } from '../../../core/model/recepcionista-data';
import { RecepcionistasService } from '../../../core/service/recepcionista/recepcionista-service';

@Component({
  selector: 'app-recepcionista-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recepcionista-components.html',
  styleUrls: ['./recepcionista-components.css'],
})
export class RecepcionistaComponent implements OnInit {
  recepcionistas: RecepcionistaData[] = [];

  constructor(private recepcionistasService: RecepcionistasService) {}

  ngOnInit(): void {
    this.listar();
  }

  // Función para listar recepcionistas del backend
  listar(): void {
    this.recepcionistasService.listarRecepcionistas().subscribe({
      next: (data) => {
        this.recepcionistas = data;
        console.log('Recepcionistas recibidos:', this.recepcionistas);
      },
      error: (err) => {
        console.error('Error al cargar recepcionistas:', err);
        alert('Error al conectar con el servidor');
      },
    });
  }
}