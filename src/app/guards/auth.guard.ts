import { CanActivateFn, Router } from '@angular/router';
import { AutenticacionService } from '../servicios/autentication.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
   const authService = inject(AutenticacionService);
  const router = inject(Router);
  
  if (authService.sesionIniciada()) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
