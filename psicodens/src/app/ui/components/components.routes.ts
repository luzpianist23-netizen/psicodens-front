import { Routes } from "@angular/router";
import { LayoutComponent } from "../home/layout-component/layout-component";
import { InicioComponent } from "../home/inicio-component/inicio-component";
import { PersonasComponents } from "./personas-components/personas-components";
import { ProfesionalComponent } from "./profesional-components/profesional-components";

export const uiRoutes: Routes = [
  {
    path: '',
    component: LayoutComponent,    // <= layout con header
    children: [
      { path: '', component: InicioComponent },
      { path: 'personas', component: PersonasComponents },
      { path: 'profesionales', component: ProfesionalComponent },
    ]
  }
];