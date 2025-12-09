// PagosComponent ts (ej: app/ui/components/pagos/pagos.component.ts)
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


import { TratamientoSaldoData } from '../../../core/model/tratamiento-saldo-data';
import { RecepcionistaData } from '../../../core/model/recepcionista-data';
import { PagoData } from '../../../core/model/pago-data';
import { PagosService } from '../../../core/service/pago/pago-service';
import { RecepcionistasService } from '../../../core/service/recepcionista/recepcionista-service';

@Component({
  selector: 'app-pagos-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pago-components.html',
  styleUrls: ['./pago-components.css'],
})
export class PagosComponents implements OnInit {
  tratamientosConSaldo: TratamientoSaldoData[] = []; // Lista de tratamientos con saldo
  recepcionistas: RecepcionistaData[] = []; // Lista de recepcionistas para select

  // Flags y datos para modales/formularios
  mostrarFormularioCobro: boolean = false;
  mostrarHistorial: boolean = false;
  tratamientoSeleccionadoId?: number;
  historialPagos: PagoData[] = [];
  totalPagadoHistorial: number = 0;

  nuevoPago: { tratamientoId: number; recepcionistaId: number; monto: number } = {
    tratamientoId: 0,
    recepcionistaId: 0,
    monto: 0,
  };

  constructor(
    private pagosService: PagosService,
    private recepcionistasService: RecepcionistasService
  ) {}

  ngOnInit(): void {
    this.listarTratamientosConSaldo(); // Carga tratamientos con saldo
    this.cargarRecepcionistas(); // Carga recepcionistas
  }

  // Función para listar tratamientos con saldo
  listarTratamientosConSaldo(): void {
    this.pagosService.listarTratamientosConSaldo().subscribe({
      next: (data) => {
        this.tratamientosConSaldo = data;
        console.log('Tratamientos con saldo recibidos:', this.tratamientosConSaldo);
      },
      error: (err) => {
        console.error('Error al cargar tratamientos con saldo:', err);
        alert('Error al conectar con el servidor');
      },
    });
  }

  // Cargar recepcionistas
  cargarRecepcionistas(): void {
    this.recepcionistasService.listarRecepcionistas().subscribe({
      next: (data) => {
        this.recepcionistas = data;
        console.log('Recepcionistas recibidos:', this.recepcionistas);
      },
      error: (err) => {
        console.error('Error al cargar recepcionistas:', err);
        alert('Error al cargar recepcionistas');
      },
    });
  }

  // Iniciar cobro para un tratamiento
  iniciarCobro(tratamientoId: number): void {
    this.nuevoPago.tratamientoId = tratamientoId;
    this.nuevoPago.recepcionistaId = 0;
    this.nuevoPago.monto = 0;
    this.mostrarFormularioCobro = true;
  }

  // Registrar pago
  registrarPago(): void {
    // Validación básica
    if (this.nuevoPago.recepcionistaId === 0 || this.nuevoPago.monto <= 0) {
      alert('Por favor selecciona una recepcionista y un monto válido');
      return;
    }

    this.pagosService.registrarPago(this.nuevoPago).subscribe({
      next: (response) => {
        console.log('Pago registrado:', response);
        this.listarTratamientosConSaldo(); // Refresca la lista
        this.mostrarFormularioCobro = false;
        alert('Pago registrado correctamente');
      },
      error: (err) => {
        console.error('Error al registrar pago:', err);
        alert('Error al registrar pago');
      },
    });
  }

  // Ver historial de pagos para un tratamiento
  verHistorial(tratamientoId: number): void {
    this.tratamientoSeleccionadoId = tratamientoId;
    this.pagosService.listarPagosPorTratamiento(tratamientoId).subscribe({
      next: (data) => {
        this.historialPagos = data.pagos;
        this.totalPagadoHistorial = data.totalPagado;
        this.mostrarHistorial = true;
        console.log('Historial de pagos:', this.historialPagos);
      },
      error: (err) => {
        console.error('Error al cargar historial de pagos:', err);
        alert('Error al cargar historial');
      },
    });
  }

  // Cerrar modales
  cerrarCobro(): void {
    this.mostrarFormularioCobro = false;
  }

  cerrarHistorial(): void {
    this.mostrarHistorial = false;
  }
}