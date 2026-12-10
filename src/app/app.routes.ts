import { Routes } from '@angular/router';
import { Objetos } from './pages/objetos/objetos';
import { Habilidades } from './pages/habilidades/habilidades';
import { Apuntes } from './pages/apuntes/apuntes';

export const routes: Routes = [
  { path: '', component: Objetos, title: 'Objetos · SkyWiki' },
  { path: 'habilidades', component: Habilidades, title: 'Habilidades · SkyWiki' },
  { path: 'apuntes', component: Apuntes, title: 'Mis apuntes · SkyWiki' },
  { path: '**', redirectTo: '' },
];
