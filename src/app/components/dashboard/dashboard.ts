import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { interval } from 'rxjs';
import { SensorApiService } from '../../services/sensor-api.service';
import { SensorLatest } from '../../models/sensor-latest.model';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {
  private readonly sensorService = inject(SensorApiService);
  private readonly destroyRef = inject(DestroyRef);

  sensors = signal<SensorLatest[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);
  lastUpdated = signal<Date | null>(null);

  constructor() {
    this.loadData();
    interval(30000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.loadData());
  }

  loadData(): void {
    this.sensorService.getAllLatest().subscribe({
      next: (data) => {
        this.sensors.set(data);
        this.lastUpdated.set(new Date());
        this.loading.set(false);
        this.error.set(null);
      },
      error: () => {
        this.error.set('データの取得に失敗しました。Spring Boot API が起動しているか確認してください。');
        this.loading.set(false);
      }
    });
  }
}
