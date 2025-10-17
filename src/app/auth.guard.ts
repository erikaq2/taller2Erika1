import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  // si está autenticado, puede pasar
  if (auth.isAuthenticated()) {
    return true;
  }

  // si no, redirige al login
  router.navigate(['/login']);
  return false;
};
