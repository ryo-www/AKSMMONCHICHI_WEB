import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { HistoryComponent } from './components/history/history';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'history/:id', component: HistoryComponent },
  { path: '**', redirectTo: '' }
];
