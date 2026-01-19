import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { Leave } from '../../../../core/models/leave.model';
import * as LeavesActions from '../../../../store/leaves/leaves.actions';
import {
  selectAllLeaves,
  selectLeavesLoading,
  selectLeavesError
} from '../../../../store/leaves/leaves.selectors';

@Component({
  selector: 'app-leave-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './leave-list.component.html',
  styleUrls: ['./leave-list.component.css'] // 🔴 REQUIRED


})
export class LeaveListComponent implements OnInit {

  leaves$: Observable<Leave[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;

  constructor(private store: Store) {
    this.leaves$ = this.store.select(selectAllLeaves);
    this.loading$ = this.store.select(selectLeavesLoading);
    this.error$ = this.store.select(selectLeavesError);
  }

  ngOnInit(): void {
    this.store.dispatch(LeavesActions.loadLeaves());
  }
}
