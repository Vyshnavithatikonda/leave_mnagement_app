export type LeaveStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface Leave {
  id: string;
  employeeName: string;
  leaveType: string;
  fromDate: string;
  toDate: string;
  status: LeaveStatus;
}
