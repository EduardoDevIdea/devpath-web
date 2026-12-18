import { HttpErrorResponse } from '@angular/common/http';

export function extractApiErrorMessage(error: unknown, fallback = 'Não foi possível concluir a operação.'): string {
  if (error instanceof HttpErrorResponse) {
    const body = error.error;
    if (body && typeof body === 'object') {
      const payload = body as { message?: string; errors?: string[] };
      if (Array.isArray(payload.errors) && payload.errors.length > 0) {
        return payload.errors.join(' ');
      }
      if (payload.message) {
        return payload.message;
      }
    }
    if (error.status === 0) {
      return 'Não foi possível conectar à API DevPath. Verifique se o backend está em execução.';
    }
    if (typeof body === 'string' && body.trim()) {
      return body;
    }
  }
  return fallback;
}
