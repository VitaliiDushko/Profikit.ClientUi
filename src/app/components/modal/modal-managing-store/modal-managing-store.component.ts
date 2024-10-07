import {
  Component,
  ElementRef,
  ViewChild,
  effect,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../../services/links.service';
import { ModalService } from '../modal.service';
import { UserStore } from '../../../store/user.store';
import { IModal } from '../modal-data.interface';
import { ModalManagingStoreModel } from './modal-managing-store.model';
import { RouterLink } from '@angular/router';
import { StoresStore } from '../../../store/stores.store';
import { AsyncOperationResult } from '../../../models/async-operation-result.model';
import { CompetitorsStore } from '../../../store/competitors.store';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'modal-managing-store',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
  templateUrl: './modal-managing-store.component.html',
  styleUrls: ['./modal-managing-store.component.scss'],
})
export class ModalManagingStoreComponent
  implements IModal<ModalManagingStoreModel, boolean>
{
  private isForCompetitor = true;
  private competitorStore = inject(CompetitorsStore);
  private storeStore = inject(StoresStore);
  private readonly translator = inject(TranslateService);
  private readonly modalService = inject(ModalService);

  private storeCompetitorId: string = '';
  domainName: string = '';
  errorMessage: string = '';
  isSynced: boolean = false;
  syncFrequency: number = 0;
  updatedClicked: boolean = false;
  minFrequency: number = 2;
  maxFrequency: number = 365;
  stepFrequency: number = 1;
  get modalName(): string {
    return `${this.translator.instant(
      'PAGES.MY_STORES.MODAL_MANAGING_STORE.MANAGING'
    )} ${
      this.isForCompetitor
        ? this.translator.instant(
            'PAGES.MY_STORES.MODAL_MANAGING_STORE.COMPETITOR'
          )
        : this.translator.instant('PAGES.MY_STORES.MODAL_MANAGING_STORE.STORE')
    }`;
  }

  validateValue() {
    if (this.syncFrequency < this.minFrequency) {
      this.syncFrequency = this.minFrequency;
    } else if (this.syncFrequency > this.maxFrequency) {
      this.syncFrequency = this.maxFrequency;
    } else if (this.syncFrequency % this.stepFrequency !== 0) {
      this.syncFrequency =
        Math.round(this.syncFrequency / this.stepFrequency) *
        this.stepFrequency;
    }
  }

  constructor() {}

  isLoading = false;
  isStoreCompetitorAdded = false;
  setData(data: ModalManagingStoreModel): void {
    this.isForCompetitor = data.isForCompetitor;
    this.isSynced = data.isSync;
    this.syncFrequency = data.syncIntervalDays;
    this.storeCompetitorId = data.storeCompetitorId;
    this.domainName = data.domainName;
  }
  getData(): boolean {
    return this.isStoreCompetitorAdded;
  }
  urlToStore: string = '';

  updateCompetitorOrStore() {
    this.isLoading = true;
    this.updatedClicked = true;
    if (this.isForCompetitor) {
      this.competitorStore.updateCompetitor({
        id: this.storeCompetitorId,
        isSync: this.isSynced,
        syncIntervalDays: this.syncFrequency,
      });
    } else {
      this.storeStore.updateStore({
        id: this.storeCompetitorId,
        isSync: this.isSynced,
        syncIntervalDays: this.syncFrequency,
      });
    }
  }

  close() {
    this.modalService.close();
  }
}
