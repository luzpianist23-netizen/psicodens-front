import { Routes } from "@angular/router";
import { InicioComponent } from "./home/inicio-component/inicio-component";
import { PersonasComponents } from "./components/personas-components/personas-components";
import { LayoutComponent } from "./home/layout-component/layout-component";
import { ProfesionalComponent } from "./components/profesional-components/profesional-components";
import { RecepcionistaComponent } from "./components/recepcionista-components/recepcionista-components";
import { PacienteComponent } from "./components/paciente-components/paciente-components";
import { ServiciosOdontologicosComponents } from "./components/servicios-odontologicos-components/servicios-odontologicos-components";
import { ServiciosPsicologicosComponents } from "./components/servicios-psicologicos-components/servicios-psicologicos-components";
import { TratamientosComponents } from "./components/tratamientos-components/tratamientos-components";
import { PagosComponents } from "./components/pago-components/pago-components";
import { CitasComponents } from "./components/cita-components/cita-components";

export const uiRoutes: Routes = [
  {
    path: '',
    component: LayoutComponent,    // <= layout con header
    children: [
      { path: '', component: InicioComponent },
      { path: 'personas', component: PersonasComponents },
       { path: 'profesionales', component: ProfesionalComponent },
       { path: 'recepcionistas', component: RecepcionistaComponent },
      { path: 'pacientes', component: PacienteComponent },
      { path: 'serviceOdontologico', component: ServiciosOdontologicosComponents },
      { path: 'servicePsicologico', component: ServiciosPsicologicosComponents },
      { path: 'tratamientos', component: TratamientosComponents },
       { path: 'pagos', component: PagosComponents },
        { path: 'citas', component: CitasComponents },
    ]
  }
];