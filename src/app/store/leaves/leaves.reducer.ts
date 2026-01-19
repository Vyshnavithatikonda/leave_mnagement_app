import { createReducer, on } from '@ngrx/store';
import { leavesAdapter, initialLeavesState, LeavesState } from './leaves.entity';
import * as LeavesActions from './leaves.actions';
import * as LeaveEvents from '../../features/leaves/events/leave.events';

export const leavesReducer = createReducer(
  initialLeavesState,

  // Load leaves
  on(LeavesActions.loadLeaves, (state): LeavesState => ({
    ...state,
    loading: true,
    error: null
  })),

  // Load success
  on(LeavesActions.loadLeavesSuccess, (state, { leaves }): LeavesState =>
    leavesAdapter.setAll(leaves, {
      ...state,
      loading: false
    })
  ),

  // Load failure
  on(LeavesActions.loadLeavesFailure, (state, { error }): LeavesState => ({
    ...state,
    loading: false,
    error
  })),

  // ✅ Event-based updates
  on(LeaveEvents.leaveApproved, (state, { leaveId }): LeavesState =>
    leavesAdapter.updateOne(
      { id: leaveId, changes: { status: 'APPROVED' } },
      state
    )
  ),

  on(LeaveEvents.leaveRejected, (state, { leaveId }): LeavesState =>
    leavesAdapter.updateOne(
      { id: leaveId, changes: { status: 'REJECTED' } },
      state
    )
  )
);
