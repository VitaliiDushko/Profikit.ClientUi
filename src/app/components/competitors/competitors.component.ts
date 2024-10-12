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
import { StoresStore } from '../../store/stores.store';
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
import { CompetitorsStore, OperationType } from '../../store/competitors.store';
import { ModalAddCompetitorModel } from '../modal/modal-add-competitor/modal-add-competitor.model';
import { ModalAddCompetitorComponent } from '../modal/modal-add-competitor/modal-add-competitor.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { AppStateStore } from '../../store/app-state.store';

@Component({
  selector: 'competitors',
  standalone: true,
  imports: [
    CommonModule,
    ContextMenuComponent,
    MatSnackBarModule,
    DateCustomFormatPipe,
    FormsModule,
    TranslateModule,
  ],
  templateUrl: './competitors.component.html',
  styleUrls: ['./competitors.component.scss'],
})
export class CompetitorsComponent implements OnInit {
  private readonly competitorsStore = inject(CompetitorsStore);
  private readonly userStore = inject(UserStore);
  private readonly modalService = inject(ModalService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly translator = inject(TranslateService);
  private readonly appStateStore = inject(AppStateStore);
  filter = this.appStateStore.competitorsFilter;

  @ViewChild('contextMenu', { static: true })
  contextMenu!: ContextMenuComponent;
  stores = this.competitorsStore.entities;
  asyncOperationResult = this.competitorsStore.asyncOperationResult;
  operationType = this.competitorsStore.operationType;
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
    console.log('FILTER Competitor stores', f);
    if (f) {
      return this.stores()?.filter((g) => {
        console.log(
          'FILTERING Competitor stores DETAils',
          g.domain.toLowerCase()
        );
        return g.domain.toLowerCase().includes(f);
      });
    }
    return this.stores();
  });

  constructor() {
    this.competitorsStore.emptyStore();
    effect(() => {
      if (this.userStore.selectedProfileId()) {
        this.competitorsStore.load();
      }
    });

    effect(() => {
      if (
        this.operationType() != OperationType.None &&
        this.asyncOperationResult() === AsyncOperationResult.Error
      ) {
        this.modalService.close();
        console.log('IN FIRST IF');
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
        console.log('IN SECOND IF');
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
    const store = this.competitorsStore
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
        isForCompetitor: true,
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
        message: this.translator.instant('PAGES.COMPETITORS.REMOVAL_MESSAGE'),
        data: this.menuOpenedForThisId,
      } as ModalConfirmModel,
      ({ confirmed, data }) => {
        if (confirmed) {
          this.messageForSuccessAsyncOperation =
            'Competitor removed successfully';
          this.messageForFailedAsyncOperation = 'An error occurred. Try again.';
          this.competitorsStore.removeCompetitor(data);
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
      ModalAddCompetitorComponent,
      {
        noCloseOnBackgroundClick: true,
      },
      { data: undefined } as ModalAddCompetitorModel,
      (added: boolean) => {
        if (added && this.userStore.selectedProfileId()) {
          this.competitorsStore.load();
        }
      }
    );
  }
}
