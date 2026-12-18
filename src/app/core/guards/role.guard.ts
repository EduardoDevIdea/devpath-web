import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const toast = inject(ToastService);

  const requiredRole = route.data['role'] as string | undefined;
  const user = auth.user();

  if (!user) {
    return router.createUrlTree([requiredRole === 'suporte' ? '/suporte/login' : '/login']);
  }

  if (!requiredRole || user.tipo === requiredRole) {
    return true;
  }

  toast.show('Você não tem permissão para acessar esta área.', 'warning');
  return router.createUrlTree([user.tipo === 'suporte' ? '/suporte' : '/home']);
};
