import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Leave, LeaveStatus } from '../models/leave.model';

@Injectable({
  providedIn: 'root'
})
export class LeavesApiService {

  getLeaves(): Observable<Leave[]> {
    const leaves: Leave[] = [
      {
        id: '1',
        employeeName: 'John Doe',
        leaveType: 'Annual',
        fromDate: '2025-01-10',
        toDate: '2025-01-12',
        status: 'PENDING'
      },
      {
        id: '2',
        employeeName: 'Jane Smith',
        leaveType: 'Sick',
        fromDate: '2025-01-15',
        toDate: '2025-01-16',
        status: 'APPROVED'
      }
    ];

    return of(leaves).pipe(delay(800));
  }
}
