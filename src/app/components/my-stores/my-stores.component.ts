import { CommonModule } from '@angular/common';
import {
  Component,
  computed,
  effect,
  inject,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import { ContextMenuComponent } from '../common/context-menu/context-menu.component';
import { FormsModule } from '@angular/forms';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { OperationType, StoresStore } from '../../store/stores.store';
import { UserStore } from '../../store/user.store';
import { DateCustomFormatPipe } from '../../directives/date-custom-format.pipe';
import { ModalService } from '../modal/modal.service';
import { ModalAddMyStoreComponent } from '../modal/modal-add-my-store/modal-add-my-store.component';
import { ModalAddMyStoreModel } from '../modal/modal-add-my-store/modal-add-my-store.model';
import { ModalConfirm } from '../modal/modal-confirm/modal-confirm.component';
import { ModalConfirmModel } from '../modal/modal-confirm/modal-confirm.model';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AsyncOperationResult } from '../../models/async-operation-result.model';
import { ModalManagingStoreComponent } from '../modal/modal-managing-store/modal-managing-store.component';
import { ModalManagingStoreModel } from '../modal/modal-managing-store/modal-managing-store.model';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AppStateStore } from '../../store/app-state.store';

@Component({
  selector: 'my-stores',
  standalone: true,
  imports: [
    CommonModule,
    ContextMenuComponent,
    MatSnackBarModule,
    DateCustomFormatPipe,
    FormsModule,
    TranslateModule,
  ],
  templateUrl: './my-stores.component.html',
  styleUrls: ['./my-stores.component.scss'],
})
export class MyStoresComponent implements OnInit {
  private readonly storesStore = inject(StoresStore);
  private readonly userStore = inject(UserStore);
  private readonly modalService = inject(ModalService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly translator = inject(TranslateService);
  private readonly appStateStore = inject(AppStateStore);
  filter = this.appStateStore.myStoresFilter;

  @ViewChild('contextMenu', { static: true })
  contextMenu!: ContextMenuComponent;
  stores = this.storesStore.entities;
  asyncOperationResult = this.storesStore.asyncOperationResult;
  operationType = this.storesStore.operationType;
  messageForSuccessAsyncOperation = '';
  messageForFailedAsyncOperation = '';
  menuOpenedForThisId = '';
  searchSig = signal<string>('');
  searchSigToObserve = toSignal(
    toObservable(this.searchSig).pipe(debounceTime(300), distinctUntilChanged())
  );
  menuItems: any[] = [];
  filteredStores = computed(() => {
    const f = this.filter();
    console.log('FILTER My stores', f);
    if (f) {
      return this.stores()?.filter((g) => {
        console.log('FILTERING My stores DETAils', g.domain.toLowerCase());
        return g.domain.toLowerCase().includes(f);
      });
    }
    return this.stores();
  });

  constructor() {
    this.storesStore.emptyStore();
    effect(() => {
      if (this.userStore.selectedProfileId()) {
        this.storesStore.load();
      }
    });

    effect(() => {
      if (
        this.operationType() != OperationType.None &&
        this.asyncOperationResult() === AsyncOperationResult.Error
      ) {
        this.modalService.close();
        this.snackBar.open(this.messageForFailedAsyncOperation, 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar'],
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      } else if (
        (this.operationType() === OperationType.Update ||
          this.operationType() === OperationType.Remove) &&
        this.asyncOperationResult() === AsyncOperationResult.Success
      ) {
        this.modalService.close();
        this.snackBar.open(this.messageForSuccessAsyncOperation, 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      }
    });
  }

  ngOnInit() {
    this.translator
      .get(['CONTEXT_MENU.MANAGE', 'CONTEXT_MENU.DELETE'])
      .subscribe((translations) => {
        this.menuItems = [
          {
            label: translations['CONTEXT_MENU.MANAGE'],
            icon: 'assets/icons/cogwheel_icon.svg',
            action: () => this.manage(),
          },
          {
            label: translations['CONTEXT_MENU.DELETE'],
            icon: 'assets/icons/red_trash_can_icon.svg',
            action: () => this.delete(),
          },
        ];
      });
  }

  manage() {
    console.log('Manage clicked for ');
    this.messageForSuccessAsyncOperation =
      'Store sync configuration updated successfully';
    this.messageForFailedAsyncOperation = 'An error occurred. Try again.';
    const store = this.storesStore
      .entities()
      .find((s) => s.id === this.menuOpenedForThisId);
    this.modalService.open(
      ModalManagingStoreComponent,
      {
        noCloseOnBackgroundClick: true,
        smallMode: true,
      },
      {
        storeCompetitorId: this.menuOpenedForThisId,
        isSync: store?.isSync || false,
        syncIntervalDays: store?.syncIntervalDays || 0,
        domainName: store?.domain,
        isForCompetitor: false,
      } as ModalManagingStoreModel,
      (data) => {}
    );
  }

  delete() {
    console.log(this.menuOpenedForThisId);
    this.modalService.open(
      ModalConfirm,
      {
        noCloseOnBackgroundClick: true,
        smallMode: true,
      },
      {
        title: this.translator.instant('COMMON_MODALS.CONFIRM.CONFIRM_REMOVAL'),
        message: this.translator.instant('PAGES.MY_STORES.REMOVAL_MESSAGE'),
        data: this.menuOpenedForThisId,
      } as ModalConfirmModel,
      ({ confirmed, data }) => {
        if (confirmed) {
          this.messageForSuccessAsyncOperation = 'Store removed successfully';
          this.messageForFailedAsyncOperation = 'An error occurred. Try again.';

          this.storesStore.removeStore(data);
        }
      }
    );
  }

  openContextMenu($event: { event: any; id: string | undefined }) {
    this.menuOpenedForThisId = $event.id || '';
    this.contextMenu.open($event.event);
  }

  onCloseContextMenu() {
    console.log('onCloseContextMentu');
    this.menuOpenedForThisId = '';
  }

  openAddStoreModal() {
    this.messageForSuccessAsyncOperation = 'Store added successfully.';
    this.messageForFailedAsyncOperation = 'An error occurred. Try again.';
    this.modalService.open(
      ModalAddMyStoreComponent,
      {
        noCloseOnBackgroundClick: true,
        middleMode: true,
      },
      {} as ModalAddMyStoreModel,
      (added: boolean) => {
        if (added && this.userStore.selectedProfileId()) {
          this.storesStore.load();
        }
      }
    );
  }
}
