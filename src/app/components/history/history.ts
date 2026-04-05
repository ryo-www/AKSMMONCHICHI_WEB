import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SensorApiService } from '../../services/sensor-api.service';
import { SensorLatest } from '../../models/sensor-latest.model';

@Component({
  selector: 'app-history',
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './history.html',
  styleUrl: './history.css'
})
export class HistoryComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly sensorService = inject(SensorApiService);

  sensorId = signal('');
  records = signal<SensorLatest[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  from = '';
  to = '';
  page = signal(0);
  size = 20;
  hasMore = signal(false);

  ngOnInit(): void {
    this.sensorId.set(this.route.snapshot.params['id']);
    this.loadHistory();
  }

  loadHistory(): void {
    this.loading.set(true);
    this.sensorService
      .getHistory(
        this.sensorId(),
        this.toIso(this.from),
        this.toIso(this.to),
        this.page(),
        this.size
      )
      .subscribe({
        next: (data) => {
          this.records.set(data);
          this.hasMore.set(data.length === this.size);
          this.loading.set(false);
          this.error.set(null);
        },
        error: () => {
          this.error.set('データの取得に失敗しました。');
          this.loading.set(false);
        }
      });
  }

  search(): void {
    this.page.set(0);
    this.loadHistory();
  }

  prevPage(): void {
    if (this.page() > 0) {
      this.page.update((p) => p - 1);
      this.loadHistory();
    }
  }

  nextPage(): void {
    this.page.update((p) => p + 1);
    this.loadHistory();
  }

  /** datetime-local の値（HH:mm）に秒を補完して ISO 形式に変換 */
  private toIso(value: string): string | undefined {
    if (!value) return undefined;
    return value.length === 16 ? `${value}:00` : value;
  }
}
