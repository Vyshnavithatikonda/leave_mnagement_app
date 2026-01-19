import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LeaveListComponent } from './leave-list.component';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { Leave } from '../../../../core/models/leave.model';
import * as LeavesActions from '../../../../store/leaves/leaves.actions';

describe('LeaveListComponent', () => {
  let component: LeaveListComponent;
  let fixture: ComponentFixture<LeaveListComponent>;
  let store: MockStore;

  const mockLeaves: Leave[] = [
    {
      id: '1',
      employeeName: 'John Doe',
      leaveType: 'Annual',
      status: 'PENDING',
      fromDate: '2024-01-01',
      toDate: '2024-01-05'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LeaveListComponent, RouterTestingModule],
      providers: [
        provideMockStore({
          initialState: {
            leaves: {
              ids: ['1'],
              entities: { '1': mockLeaves[0] },
              loading: false,
              error: null,
              selectedLeaveId: null
            }
          }
        })
      ]
    }).compileComponents();

    store = TestBed.inject(MockStore);
    fixture = TestBed.createComponent(LeaveListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should dispatch loadLeaves on init', () => {
    const spy = spyOn(store, 'dispatch');
    component.ngOnInit();
    expect(spy).toHaveBeenCalledWith(LeavesActions.loadLeaves());
  });
});
