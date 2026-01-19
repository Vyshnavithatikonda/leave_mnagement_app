import { createFeatureSelector, createSelector } from '@ngrx/store';
import { leavesAdapter, LeavesState } from './leaves.entity';

/**
 * Feature selector
 */
export const selectLeavesState =
  createFeatureSelector<LeavesState>('leaves');

/**
 * Entity selectors
 */
const {
  selectAll,
  selectEntities
} = leavesAdapter.getSelectors(selectLeavesState);

/**
 * Public selectors
 */
export const selectAllLeaves = selectAll;

export const selectLeavesLoading = createSelector(
  selectLeavesState,
  (state) => state.loading
);

export const selectLeavesError = createSelector(
  selectLeavesState,
  (state) => state.error
);

export const selectSelectedLeaveId = createSelector(
  selectLeavesState,
  (state) => state.selectedLeaveId
);

export const selectSelectedLeave = createSelector(
  selectEntities,
  selectSelectedLeaveId,
  (entities, id) => (id ? entities[id] ?? null : null)
);
