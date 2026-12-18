import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse, RoadmapArea } from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class RoadmapService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/roadmap`;

  getRoadmap(): Observable<RoadmapArea[]> {
    return this.http
      .get<ApiResponse<RoadmapArea[]>>(this.baseUrl)
      .pipe(map((response) => response.data ?? []));
  }
}
