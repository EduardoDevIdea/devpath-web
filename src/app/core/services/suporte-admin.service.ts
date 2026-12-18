import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ApiResponse,
  AreaRequest,
  AreaResponse,
  CreateSuporteRequest,
  NivelAreaRequest,
  NivelAreaResponse,
  SuporteResponse,
  TecnologiaAreaCreateRequest,
  TecnologiaAreaResponse,
  TecnologiaAreaUpdateRequest,
  TecnologiaRequest,
  TecnologiaResponse,
  UpdateSuporteRequest,
} from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class SuporteAdminService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  // --- Suportes ---
  listSuportes(): Observable<SuporteResponse[]> {
    return this.http
      .get<ApiResponse<SuporteResponse[]>>(`${this.api}/suportes`)
      .pipe(map((r) => r.data ?? []));
  }

  createSuporte(payload: CreateSuporteRequest): Observable<SuporteResponse> {
    return this.http
      .post<ApiResponse<SuporteResponse>>(`${this.api}/suportes`, payload)
      .pipe(map((r) => r.data));
  }

  updateSuporte(id: number, payload: UpdateSuporteRequest): Observable<SuporteResponse> {
    return this.http
      .put<ApiResponse<SuporteResponse>>(`${this.api}/suportes/${id}`, payload)
      .pipe(map((r) => r.data));
  }

  deleteSuporte(id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<object>>(`${this.api}/suportes/${id}`)
      .pipe(map(() => undefined));
  }

  // --- Áreas ---
  listAreas(): Observable<AreaResponse[]> {
    return this.http
      .get<ApiResponse<AreaResponse[]>>(`${this.api}/areas`)
      .pipe(map((r) => r.data ?? []));
  }

  createArea(payload: AreaRequest): Observable<AreaResponse> {
    return this.http
      .post<ApiResponse<AreaResponse>>(`${this.api}/areas`, payload)
      .pipe(map((r) => r.data));
  }

  updateArea(id: number, payload: AreaRequest): Observable<AreaResponse> {
    return this.http
      .put<ApiResponse<AreaResponse>>(`${this.api}/areas/${id}`, payload)
      .pipe(map((r) => r.data));
  }

  deleteArea(id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<object>>(`${this.api}/areas/${id}`)
      .pipe(map(() => undefined));
  }

  // --- Níveis da área ---
  listNiveis(areaId: number): Observable<NivelAreaResponse[]> {
    return this.http
      .get<ApiResponse<NivelAreaResponse[]>>(`${this.api}/areas/${areaId}/niveis`)
      .pipe(map((r) => r.data ?? []));
  }

  createNivel(areaId: number, payload: NivelAreaRequest): Observable<NivelAreaResponse> {
    return this.http
      .post<ApiResponse<NivelAreaResponse>>(`${this.api}/areas/${areaId}/niveis`, payload)
      .pipe(map((r) => r.data));
  }

  updateNivel(areaId: number, id: number, payload: NivelAreaRequest): Observable<NivelAreaResponse> {
    return this.http
      .put<ApiResponse<NivelAreaResponse>>(`${this.api}/areas/${areaId}/niveis/${id}`, payload)
      .pipe(map((r) => r.data));
  }

  deleteNivel(areaId: number, id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<object>>(`${this.api}/areas/${areaId}/niveis/${id}`)
      .pipe(map(() => undefined));
  }

  // --- Tecnologias ---
  listTecnologias(): Observable<TecnologiaResponse[]> {
    return this.http
      .get<ApiResponse<TecnologiaResponse[]>>(`${this.api}/tecnologias`)
      .pipe(map((r) => r.data ?? []));
  }

  createTecnologia(payload: TecnologiaRequest): Observable<TecnologiaResponse> {
    return this.http
      .post<ApiResponse<TecnologiaResponse>>(`${this.api}/tecnologias`, payload)
      .pipe(map((r) => r.data));
  }

  updateTecnologia(id: number, payload: TecnologiaRequest): Observable<TecnologiaResponse> {
    return this.http
      .put<ApiResponse<TecnologiaResponse>>(`${this.api}/tecnologias/${id}`, payload)
      .pipe(map((r) => r.data));
  }

  deleteTecnologia(id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<object>>(`${this.api}/tecnologias/${id}`)
      .pipe(map(() => undefined));
  }

  // --- Vínculos TecnologiaArea ---
  listTecnologiaArea(areaId: number): Observable<TecnologiaAreaResponse[]> {
    return this.http
      .get<ApiResponse<TecnologiaAreaResponse[]>>(`${this.api}/areas/${areaId}/tecnologias`)
      .pipe(map((r) => r.data ?? []));
  }

  createTecnologiaArea(
    areaId: number,
    payload: TecnologiaAreaCreateRequest
  ): Observable<TecnologiaAreaResponse> {
    return this.http
      .post<ApiResponse<TecnologiaAreaResponse>>(`${this.api}/areas/${areaId}/tecnologias`, payload)
      .pipe(map((r) => r.data));
  }

  updateTecnologiaArea(
    id: number,
    payload: TecnologiaAreaUpdateRequest
  ): Observable<TecnologiaAreaResponse> {
    return this.http
      .put<ApiResponse<TecnologiaAreaResponse>>(`${this.api}/tecnologia-area/${id}`, payload)
      .pipe(map((r) => r.data));
  }

  deleteTecnologiaArea(id: number): Observable<void> {
    return this.http
      .delete<ApiResponse<object>>(`${this.api}/tecnologia-area/${id}`)
      .pipe(map(() => undefined));
  }
}
