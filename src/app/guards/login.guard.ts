import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AutenticacionService } from '../servicios/autentication.service';

export const loginGuard: CanActivateFn = (route, state) => {
   const authServicio = inject(AutenticacionService);
  const router = inject(Router);

 
  if (authServicio.sesionIniciada()) {
    return true;
  }


  router.navigate(['/login']);
  return false;
};
