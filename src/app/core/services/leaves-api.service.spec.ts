import { TestBed } from '@angular/core/testing';

import { LeavesApiService } from './leaves-api.service';

describe('LeavesApiService', () => {
  let service: LeavesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LeavesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
