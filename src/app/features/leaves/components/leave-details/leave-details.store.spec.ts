import { LeaveDetailsStore } from './leave-details.store';
import { Leave } from '../../../../core/models/leave.model';

describe('LeaveDetailsStore', () => {
  let store: LeaveDetailsStore;

  beforeEach(() => {
    store = new LeaveDetailsStore();
  });

  it('should initialize with null leave', (done) => {
    store.leave$.subscribe(leave => {
      expect(leave).toBeNull();
      done();
    });
  });

  it('should set leave correctly', (done) => {
    const mockLeave: Leave = {
      id: '1',
      employeeName: 'Jane',
      leaveType: 'Sick',
      status: 'PENDING',
      fromDate: '2024-02-01',
      toDate: '2024-02-02'
    };

    store.setLeave(mockLeave);

    store.leave$.subscribe(leave => {
      expect(leave).toEqual(mockLeave);
      done();
    });
  });
});
