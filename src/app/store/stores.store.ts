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
import { ProfikitStore } from '../models/store.model';
import { AsyncOperationResult } from '../models/async-operation-result.model';

export enum OperationType {
  Load = 'Load',
  Update = 'Update',
  Remove = 'Remove',
  None = 'None',
}

interface MetadataStoresStore {
  isLoading: boolean;
  asyncOperationResult: AsyncOperationResult;
  storesFilter: string;
  operationType: OperationType;
}

const initialState: MetadataStoresStore = {
  isLoading: false,
  storesFilter: '',
  asyncOperationResult: AsyncOperationResult.None,
  operationType: OperationType.None,
};

export const StoresStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withEntities<ProfikitStore>(),
  withMethods((store, storesService = inject(StoresService)) => ({
    load: rxMethod<void>(
      pipe(
        debounceTime(300),
        tap(() =>
          patchState(store, {
            isLoading: true,
            asyncOperationResult: AsyncOperationResult.InProgress,
            operationType: OperationType.Load,
          })
        ),
        switchMap(() => {
          return storesService.getStores().pipe(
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
    updateStore: rxMethod<{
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
            operationType: OperationType.Update,
          })
        ),
        switchMap((param) => {
          return storesService
            .updateStore(param.id, param.isSync, param.syncIntervalDays)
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
    removeStore: rxMethod<string>(
      pipe(
        tap(() =>
          patchState(store, {
            isLoading: true,
            asyncOperationResult: AsyncOperationResult.InProgress,
            operationType: OperationType.Remove,
          })
        ),
        switchMap((id) => {
          return storesService.removeStore(id).pipe(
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
