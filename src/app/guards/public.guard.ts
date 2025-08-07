import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AutenticacionService } from '../servicios/autentication.service';

export const publicGuard: CanActivateFn = (route, state) => {
 const authService = inject(AutenticacionService);
  const router = inject(Router);

  console.log('sesionIniciada:', authService.sesionIniciada());

  if (authService.sesionIniciada()) {
    router.navigate(['/home']);
    return false;
  }

  return true;
};
