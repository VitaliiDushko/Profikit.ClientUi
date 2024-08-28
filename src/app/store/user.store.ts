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
import {
  debounceTime,
  distinctUntilChanged,
  of,
  pipe,
  switchMap,
  tap,
} from 'rxjs';
import { ProfikitUserService } from '../services/profikit-user.service';
import { KeycloakProfile } from 'keycloak-js';
import { ProfikitTariff } from '../models/tariff.model';

export interface UserStoreProfiles {
  [id: string]: { name: string; scanFrequencyHours: Array<number> };
}

export type ProfikitUser = {
  profiles: UserStoreProfiles | undefined;
  tariff: ProfikitTariff | undefined;
  selectedProfileId: string | undefined;
  keycloakProfile: KeycloakProfile | undefined;
  isLoading: boolean;
};

const initialState: ProfikitUser = {
  profiles: undefined,
  tariff: undefined,
  selectedProfileId: undefined,
  keycloakProfile: undefined,
  isLoading: false,
};

export const ProfikitSelectedProfile = 'ProfikitSelectedProfile';

export const UserStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, userService = inject(ProfikitUserService)) => ({
    loadProfiles: rxMethod<void>(
      pipe(
        debounceTime(300),
        tap(() => patchState(store, { isLoading: true })),
        switchMap(() => {
          return userService.getProfiles().pipe(
            tapResponse({
              next: (profiles) => {
                const profilesObj = profiles.reduce((acc, current) => {
                  acc[current.id] = {
                    name: current.name,
                    scanFrequencyHours: current.scanFrequencyHours,
                  };
                  return acc;
                }, {} as UserStoreProfiles);
                const selectedProfileId = localStorage.getItem(
                  ProfikitSelectedProfile
                );
                patchState(store, {
                  profiles: profilesObj,
                  selectedProfileId:
                    selectedProfileId && profilesObj[selectedProfileId]
                      ? selectedProfileId
                      : Object.keys(profilesObj)[0],
                  isLoading: false,
                });
              },
              error: console.error,
              finalize: () => patchState(store, { isLoading: false }),
            })
          );
        })
      )
    ),
    loadTariff: rxMethod<void>(
      pipe(
        debounceTime(300),
        tap(() => patchState(store, { isLoading: true })),
        switchMap(() => {
          return userService.getTariff().pipe(
            switchMap((tariff) => {
              if (tariff) {
                patchState(store, {
                  tariff,
                  isLoading: false,
                });
                return of(undefined);
              }
              return userService.assignInitialTariff();
            }),
            tapResponse({
              next: (initialSettings) => {
                if (initialSettings) {
                  const profilesObj = {
                    [initialSettings.profile.id]: {
                      name: initialSettings.profile.name,
                      scanFrequencyHours:
                        initialSettings.profile.scanFrequencyHours,
                    },
                  };
                  patchState(store, {
                    tariff: initialSettings.tariff,
                    isLoading: false,
                    profiles: profilesObj,
                    selectedProfileId: initialSettings.profile.id,
                  });
                }
              },
              error: (err) => {
                console.error(err);
                patchState(store, { isLoading: false });
              },
            })
          );
        })
      )
    ),
    createProfile: rxMethod<{
      name: string;
      scanFrequencyHours: number[];
    }>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((param) => {
          return userService
            .createProfile(param.name, param.scanFrequencyHours)
            .pipe(
              tapResponse({
                next: (res) => {
                  patchState(store, (state) => {
                    const profiles = structuredClone(state.profiles) || {};
                    profiles[res.id] = {
                      name: res.name,
                      scanFrequencyHours: res.scanFrequencyHours,
                    };
                    return {
                      ...state,
                      isLoading: false,
                      profiles,
                      selectedProfileId: res.id,
                    };
                  });
                },
                error: (err) => {
                  patchState(store, (state) => {
                    return {
                      ...state,
                      isLoading: false,
                    };
                  });
                  console.error(err);
                },
              })
            );
        })
      )
    ),
    updateProfile: rxMethod<{
      id: string;
      name: string;
      scanFrequencyHours?: number[];
    }>(
      pipe(
        tap(() => patchState(store, { isLoading: true })),
        switchMap((param) => {
          return userService
            .updateProfile(param.id, param.name, param.scanFrequencyHours)
            .pipe(
              tapResponse({
                next: (res) => {
                  patchState(store, (state) => {
                    const profiles = structuredClone(state.profiles) || {};
                    profiles[res.id] = {
                      name: res.name,
                      scanFrequencyHours: res.scanFrequencyHours,
                    };
                    return {
                      ...state,
                      isLoading: false,
                      profiles,
                    };
                  });
                },
                error: (err) => {
                  patchState(store, (state) => {
                    return {
                      ...state,
                      isLoading: false,
                    };
                  });
                  console.error(err);
                },
              })
            );
        })
      )
    ),
    selectProfile(profileId: string): void {
      patchState(store, (state) => ({
        ...state,
        selectedProfileId: profileId,
      }));
      localStorage.setItem(ProfikitSelectedProfile, profileId);
    },
    updateKeycloakProfile(keycloakProfile: KeycloakProfile): void {
      patchState(store, (state) => ({
        ...state,
        keycloakProfile: keycloakProfile,
      }));
    },
  })),
  withHooks({
    onInit: (store) => {
      store.loadTariff();
      store.loadProfiles();
    },
  })
);
