import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Hallic, Sensor, SensorLatest } from '../models/sensor-latest.model';

@Injectable({ providedIn: 'root' })
export class SensorApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api';

  getAllLatest(): Observable<SensorLatest[]> {
    return this.http.get<SensorLatest[]>(`${this.baseUrl}/sensors/latest`);
  }

  getLatestById(id: string): Observable<SensorLatest> {
    return this.http.get<SensorLatest>(`${this.baseUrl}/sensors/${id}/latest`);
  }

  getHistory(
    id: string,
    from: string | undefined,
    to: string | undefined,
    page: number,
    size: number
  ): Observable<SensorLatest[]> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    if (from) params = params.set('from', from);
    if (to) params = params.set('to', to);
    return this.http.get<SensorLatest[]>(`${this.baseUrl}/sensors/${id}/history`, { params });
  }

  getSensors(): Observable<Sensor[]> {
    return this.http.get<Sensor[]>(`${this.baseUrl}/sensors`);
  }

  getHallic(): Observable<Hallic[]> {
    return this.http.get<Hallic[]>(`${this.baseUrl}/hallic`);
  }
}
