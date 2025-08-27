import { Routes } from '@angular/router';
import { Main } from './pages/main/main';
import { Type } from './pages/main/type/type';
import { List } from './pages/main/list/list';
import { Pagenotfound } from './pages/main/pagenotfound/pagenotfound';
import { Guards } from './guards/guards'; 
import { Loginguards } from './loginguards/loginguards';

export const routes: Routes = [
  { path: '', component: Main, canActivate: [Loginguards] },
  { path: 'type', component: Type, canActivate: [Guards] },
  { path: 'list/:type', component: List, canActivate: [Guards] },
  { path: '**', component: Pagenotfound },
];
