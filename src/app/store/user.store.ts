import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { tapResponse } from '@ngrx/operators';
import { setAllEntities, withEntities } from '@ngrx/signals/entities';
import { Good } from '../models/good.model';
import { inject } from '@angular/core';
import { ProductsService } from '../services/products.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap, tap } from 'rxjs';
import { ProfikitUserService } from '../services/profikit-user.service';
import { KeycloakProfile } from 'keycloak-js';

export type ProfikitUser = {
  profiles: { [id: string]: string } | undefined;
  keycloakProfile: KeycloakProfile | undefined;
  isLoading: boolean;
};

const initialState: ProfikitUser = {
  profiles: undefined,
  keycloakProfile: undefined,
  isLoading: false,
};

export const UserStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, userService = inject(ProfikitUserService)) => ({
    loadProfiles: rxMethod<void>(
      pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => patchState(store, { isLoading: true })),
        switchMap(() => {
          return userService.getProfiles().pipe(
            tapResponse({
              next: (profiles) =>
                patchState(store, {
                  profiles: profiles.reduce((acc, current) => {
                    acc[current.id] = current.name;
                    return acc;
                  }, {}),
                  isLoading: true,
                }),
              error: console.error,
              finalize: () => patchState(store, { isLoading: false }),
            })
          );
        })
      )
    ),
    updateKeycloakProfile(keycloakProfile: KeycloakProfile): void {
      patchState(store, (state) => ({
        ...state,
        keycloakProfile: keycloakProfile,
      }));
    },
  })),
  withHooks({ onInit: (store) => store.loadProfiles() })
);
