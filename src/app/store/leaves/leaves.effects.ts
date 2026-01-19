import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, retry, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

import * as LeavesActions from './leaves.actions';
import { LeavesApiService } from '../../core/services/leaves-api.service';

@Injectable()
export class LeavesEffects {

  loadLeaves$ = createEffect(() =>
    this.actions$.pipe(
      ofType(LeavesActions.loadLeaves),
      switchMap(() =>
        this.api.getLeaves().pipe(
          retry(2),
          map((leaves) =>
            LeavesActions.loadLeavesSuccess({ leaves })
          ),
          catchError((error) =>
            of(
              LeavesActions.loadLeavesFailure({
                error: 'Failed to load leave requests'
              })
            )
          )
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private api: LeavesApiService
  ) {}
}
