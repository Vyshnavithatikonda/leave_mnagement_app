import { signal, computed } from '@angular/core';
import { Leave } from '../../../core/models/leave.model';

export class LeaveSelectionSignalStore {
  private selectedLeave = signal<Leave | null>(null);

  readonly selectedLeave$ = computed(() => this.selectedLeave());

  selectLeave(leave: Leave) {
    this.selectedLeave.set(leave);
  }

  clear() {
    this.selectedLeave.set(null);
  }
}
