import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { tapResponse } from '@ngrx/operators';
import {
  addEntity,
  removeAllEntities,
  removeEntity,
  setAllEntities,
  updateEntity,
  withEntities,
} from '@ngrx/signals/entities';
import { inject } from '@angular/core';
import { BrandsService } from '../services/brands.service';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { debounceTime, distinctUntilChanged, pipe, switchMap, tap } from 'rxjs';
import { Brand } from '../models/brand.model';
import { StoresService } from '../services/stores.service';
import { AsyncOperationResult } from '../models/async-operation-result.model';
import { CompetitorStore } from '../models/competitor.model';
import { CompetitorsService } from '../services/competitors.service';

interface MetadataStoresStore {
  isLoading: boolean;
  asyncOperationResult: AsyncOperationResult;
  storesFilter: string;
}

const initialState: MetadataStoresStore = {
  isLoading: false,
  storesFilter: '',
  asyncOperationResult: AsyncOperationResult.None,
};

export const CompetitorsStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<CompetitorStore>(),
  withMethods((store, compService = inject(CompetitorsService)) => ({
    load: rxMethod<void>(
      pipe(
        debounceTime(300),
        tap(() =>
          patchState(store, {
            isLoading: true,
            asyncOperationResult: AsyncOperationResult.InProgress,
          })
        ),
        switchMap(() => {
          return compService.getCompetitors().pipe(
            tapResponse({
              next: (items) => {
                patchState(store, setAllEntities(items));
                patchState(store, {
                  isLoading: false,
                  asyncOperationResult: AsyncOperationResult.Success,
                });
              },
              error: (err) => {
                console.error(err);
                patchState(store, {
                  isLoading: false,
                  asyncOperationResult: AsyncOperationResult.Error,
                });
              },
            })
          );
        })
      )
    ),
    updateCompetitor: rxMethod<{
      id: string;
      isSync: boolean;
      syncIntervalDays: number;
    }>(
      pipe(
        debounceTime(300),
        tap(() =>
          patchState(store, {
            isLoading: true,
            asyncOperationResult: AsyncOperationResult.InProgress,
          })
        ),
        switchMap((param) => {
          return compService
            .updateCompetitor(param.id, param.isSync, param.syncIntervalDays)
            .pipe(
              tapResponse({
                next: (res) => {
                  patchState(
                    store,
                    updateEntity({
                      id: param.id,
                      changes: {
                        isSync: param.isSync,
                        syncIntervalDays: param.syncIntervalDays,
                      },
                    })
                  );
                  patchState(store, {
                    isLoading: false,
                    asyncOperationResult: AsyncOperationResult.Success,
                  });
                },
                error: (err) => {
                  console.error(err);
                  patchState(store, {
                    isLoading: false,
                    asyncOperationResult: AsyncOperationResult.Error,
                  });
                },
              })
            );
        })
      )
    ),
    removeCompetitor: rxMethod<string>(
      pipe(
        tap(() =>
          patchState(store, {
            isLoading: true,
            asyncOperationResult: AsyncOperationResult.InProgress,
          })
        ),
        switchMap((id) => {
          return compService.removeCompetitor(id).pipe(
            tapResponse({
              next: (res) => {
                patchState(store, removeEntity(id));
                patchState(store, {
                  isLoading: false,
                  asyncOperationResult: AsyncOperationResult.Success,
                });
              },
              error: (err) => {
                console.error(err);
                patchState(store, {
                  isLoading: false,
                  asyncOperationResult: AsyncOperationResult.Error,
                });
              },
            })
          );
        })
      )
    ),
    emptyStore(): void {
      patchState(store, removeAllEntities());
      patchState(store, (state) => {
        return {
          isLoading: false,
          storesFilter: '',
        };
      });
    },
    updateStoresFilter(filter: string): void {
      patchState(store, (state) => ({
        ...state,
        storesFilter: filter,
      }));
    },
    removeAllEntities: () => {
      patchState(store, removeAllEntities());
    },
  }))
);
