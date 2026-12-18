import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, ProgressoRequest } from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class ProgressoService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/progresso/me`;

  getMe(): Observable<number[]> {
    return this.http
      .get<ApiResponse<number[]>>(this.baseUrl)
      .pipe(map((response) => response.data ?? []));
  }

  updateMe(tecnologiaIds: number[]): Observable<number[]> {
    const body: ProgressoRequest = { tecnologiaIds };
    return this.http
      .put<ApiResponse<number[]>>(this.baseUrl, body)
      .pipe(map((response) => response.data ?? []));
  }
}
