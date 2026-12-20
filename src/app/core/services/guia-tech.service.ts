import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, TimeoutError, timeout } from 'rxjs';
import { environment } from '../../../environments/environment';
import { GuiaTechErro, GuiaTechInfo } from '../models/guia-tech.models';

@Injectable({ providedIn: 'root' })
export class GuiaTechService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.guiaTechApiUrl.replace(/\/+$/, '');

  consultar(tecnologia: string): Observable<GuiaTechInfo> {
    return this.http
      .get<GuiaTechInfo>(`${this.baseUrl}/api/tecnologia`, {
        params: { nome: tecnologia.trim() },
      })
      .pipe(timeout(25000));
  }
}

export function extractGuiaTechErrorMessage(error: unknown, tecnologia: string): string {
  const nome = tecnologia.trim() || 'esta tecnologia';

  if (error instanceof TimeoutError) {
    return `O GuiaTech demorou para responder sobre "${nome}". Tente novamente em instantes.`;
  }

  if (error instanceof HttpErrorResponse) {
    const body =
      error.error && typeof error.error === 'object' ? (error.error as GuiaTechErro) : null;
    const codigo = body?.codigo ?? '';

    if (codigo === 'INVALID_INPUT') {
      return `O nome "${nome}" não foi aceito pelo GuiaTech. Verifique se a tecnologia está escrita corretamente.`;
    }
    if (codigo === 'RATE_LIMITED') {
      return 'Muitas consultas ao GuiaTech em pouco tempo. Aguarde alguns segundos e tente novamente.';
    }
    if (codigo === 'API_KEY_ERROR') {
      return 'O serviço GuiaTech está indisponível no momento por falha de autorização de acesso. Tente novamente mais tarde.';
    }
    if (codigo === 'MISSING_API_KEY' || codigo === 'UPSTREAM_ERROR') {
      return 'O GuiaTech está passando por uma instabilidade temporária. Tente novamente em instantes.';
    }

    switch (error.status) {
      case 0:
        return 'Não foi possível conectar ao GuiaTech. Verifique sua conexão e tente novamente.';
      case 400:
        return `O nome "${nome}" não foi aceito pelo GuiaTech. Verifique se a tecnologia está escrita corretamente.`;
      case 401:
      case 403:
        return 'O serviço GuiaTech está indisponível no momento por falha de autorização de acesso. Tente novamente mais tarde.';
      case 404:
        return `Não encontramos informações sobre "${nome}" no GuiaTech. Verifique o nome da tecnologia ou pesquise na web.`;
      case 429:
        return 'Muitas consultas ao GuiaTech em pouco tempo. Aguarde alguns segundos e tente novamente.';
      case 500:
      case 502:
      case 503:
      case 504:
        return 'O GuiaTech está passando por uma instabilidade temporária. Tente novamente em instantes.';
      default:
        break;
    }
  }

  return `Não foi possível carregar as informações sobre "${nome}" agora. Tente novamente ou pesquise na web.`;
}
