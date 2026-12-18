import { HttpInterceptorFn } from '@angular/common/http';
import { readStoredSession } from '../auth-session';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const session = readStoredSession();
  if (!session?.token) {
    return next(req);
  }

  const authenticatedReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${session.token}`,
    },
  });

  return next(authenticatedReq);
};
