import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { readStoredSession } from '../auth-session';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const session = readStoredSession();
  if (!session?.token || !req.url.startsWith(environment.apiUrl)) {
    return next(req);
  }

  const authenticatedReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${session.token}`,
    },
  });

  return next(authenticatedReq);
};
