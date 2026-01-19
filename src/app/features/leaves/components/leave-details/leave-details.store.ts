import { Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { Leave } from '../../../../core/models/leave.model';

export interface LeaveDetailsState {
  leave: Leave | null;
}

@Injectable()
export class LeaveDetailsStore extends ComponentStore<LeaveDetailsState> {

  constructor() {
    super({ leave: null });
  }

  // updater
  readonly setLeave = this.updater<Leave | null>(
    (state, leave) => ({ ...state, leave })
  );

  // selector
  readonly leave$ = this.select(state => state.leave);
}
