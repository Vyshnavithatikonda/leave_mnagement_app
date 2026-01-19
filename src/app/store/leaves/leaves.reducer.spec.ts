import { leavesReducer } from './leaves.reducer';
import { initialLeavesState, leavesAdapter } from './leaves.entity';
import * as LeaveEvents from '../../features/leaves/events/leave.events';
import { Leave } from '../../core/models/leave.model';

describe('LeavesReducer', () => {

  const mockLeave: Leave = {
    id: '1',
    employeeName: 'John',
    leaveType: 'Annual',
    status: 'PENDING',
    fromDate: '2024-01-01',
    toDate: '2024-01-05'
  };

  it('should return initial state', () => {
    const state = leavesReducer(undefined, { type: 'UNKNOWN' });
    expect(state).toEqual(initialLeavesState);
  });

  it('should approve a leave', () => {
    const state = leavesAdapter.addOne(
      mockLeave,
      initialLeavesState
    );

    const action = LeaveEvents.leaveApproved({ leaveId: '1' });
    const newState = leavesReducer(state, action);

    expect(newState.entities['1']?.status).toBe('APPROVED');
  });

  it('should reject a leave', () => {
    const state = leavesAdapter.addOne(
      mockLeave,
      initialLeavesState
    );

    const action = LeaveEvents.leaveRejected({ leaveId: '1' });
    const newState = leavesReducer(state, action);

    expect(newState.entities['1']?.status).toBe('REJECTED');
  });
});
