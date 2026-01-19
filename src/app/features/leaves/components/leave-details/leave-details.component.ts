import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest, map } from 'rxjs';

import { LeaveDetailsStore } from './leave-details.store';
import { Leave } from '../../../../core/models/leave.model';
import { selectAllLeaves } from '../../../../store/leaves/leaves.selectors';
import * as LeaveEvents from '../../events/leave.events';

@Component({
  selector: 'app-leave-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [LeaveDetailsStore],
  templateUrl: './leave-details.component.html',
  styleUrls: ['./leave-details.component.css'] // 🔴 MUST EXIST
})
export class LeaveDetailsComponent {

  // ✅ Component Store selector
  leave$ = this.detailsStore.leave$;

  // ✅ Signal for UI tabs
  activeTab = signal<'details' | 'history'>('details');

  constructor(
    private route: ActivatedRoute,
    private store: Store,
    private detailsStore: LeaveDetailsStore
  ) {
    combineLatest([
      this.route.paramMap,
      this.store.select(selectAllLeaves)
    ])
      .pipe(
        map(([params, leaves]) => {
          const id = params.get('id');
          return leaves.find(l => l.id === id) ?? null;
        })
      )
      .subscribe(leave => this.detailsStore.setLeave(leave));
  }

  // ✅ Signal handler
  switchTab(tab: 'details' | 'history'): void {
    this.activeTab.set(tab);
  }

  // ✅ Event-based updates
  approve(id: string): void {
    this.store.dispatch(
      LeaveEvents.leaveApproved({ leaveId: id })
    );
  }

  reject(id: string): void {
    this.store.dispatch(
      LeaveEvents.leaveRejected({ leaveId: id })
    );
  }
}
