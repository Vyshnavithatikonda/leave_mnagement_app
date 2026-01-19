import { getRouterSelectors } from '@ngrx/router-store';

export const {
  selectRouteParam,
  selectRouteParams,
  selectRouteData,
  selectUrl
} = getRouterSelectors();
