import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideRouterStore } from '@ngrx/router-store';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { leavesReducer } from './store/leaves/leaves.reducer';
import { LeavesEffects } from './store/leaves/leaves.effects';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    // ✅ Global Store
    provideStore({
      leaves: leavesReducer
    }),

    // ✅ Register Effects properly
    provideEffects([LeavesEffects]),

    // ✅ Router Store
    provideRouterStore(),

    // ✅ DevTools (safe in dev)
    provideStoreDevtools()
  ]
};
