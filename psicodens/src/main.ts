// main.ts corregido
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app'; // Asumiendo que el componente root se llama 'App' basado en tu import
import { provideHttpClient } from '@angular/common/http';
import { mergeApplicationConfig } from '@angular/core'; // Importa esto para mergear configs

// Mergea la config existente con el nuevo provider
const config = mergeApplicationConfig(appConfig, {
  providers: [provideHttpClient()]
});

bootstrapApplication(App, config) // Usa 'App' en lugar de 'AppComponent'
  .catch((err) => console.error(err));