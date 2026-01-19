import { createAction, props } from '@ngrx/store';
import { Leave } from '../../core/models/leave.model';

export const loadLeaves = createAction(
  '[Leaves] Load Leaves'
);

export const loadLeavesSuccess = createAction(
  '[Leaves] Load Leaves Success',
  props<{ leaves: Leave[] }>()
);

export const loadLeavesFailure = createAction(
  '[Leaves] Load Leaves Failure',
  props<{ error: string }>()
);
export const selectLeave = createAction(
  '[Leaves] Select Leave',
  props<{ leaveId: string }>()
);
