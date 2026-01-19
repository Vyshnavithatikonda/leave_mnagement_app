import { Routes } from '@angular/router';
import { LeaveListComponent } from './features/leaves/components/leave-list/leave-list.component';
import { LeaveDetailsComponent } from './features/leaves/components/leave-details/leave-details.component';

export const routes: Routes = [
  { path: '', component: LeaveListComponent },
  { path: 'leaves/:id', component: LeaveDetailsComponent },
  { path: '**', redirectTo: '' }
];
