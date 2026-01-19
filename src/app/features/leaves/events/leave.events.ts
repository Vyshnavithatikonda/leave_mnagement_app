import { createAction, props } from '@ngrx/store';

export const leaveApproved = createAction(
  '[Leave Event] Approved',
  props<{ leaveId: string }>()
);

export const leaveRejected = createAction(
  '[Leave Event] Rejected',
  props<{ leaveId: string }>()
);
