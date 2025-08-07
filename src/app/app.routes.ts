import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { RegistroUsuarioComponent } from './components/registro-usuario/registro-usuario.component';
import { LoginComponent } from './components/login/login.component';
import { CrearCursoComponent } from './components/crear-curso/crear-curso.component';


import { authGuard } from './guards/auth.guard';        
import { publicGuard } from './guards/public.guard';    
import { FormularioCursoComponent } from './components/forrmulario-curso/forrmulario-curso.component';

export const routes: Routes = [
  {
    path: 'home',
    component: HomeComponent,
    canActivate: [authGuard]
  },
  {
    path: 'registro',
    component: RegistroUsuarioComponent,
    canActivate: [publicGuard] // Solo si NO está logueado
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [publicGuard] // Solo si NO está logueado
  },
  {
    path: 'cursos',
    component: CrearCursoComponent,
    canActivate: [authGuard]
  },
  {
    path: 'cursos/crear',
    component: FormularioCursoComponent,
    canActivate: [authGuard]
  },
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/home'
  }
];
