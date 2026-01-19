import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { Leave } from '../../core/models/leave.model';

export interface LeavesState extends EntityState<Leave> {
  loading: boolean;
  error: string | null;
  selectedLeaveId: string | null;
}

export const leavesAdapter: EntityAdapter<Leave> =
  createEntityAdapter<Leave>({
    selectId: (leave) => leave.id
  });

export const initialLeavesState: LeavesState =
  leavesAdapter.getInitialState({
    loading: false,
    error: null,
    selectedLeaveId: null
  });
