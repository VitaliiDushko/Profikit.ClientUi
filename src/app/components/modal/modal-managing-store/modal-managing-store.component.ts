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

@Component({
  selector: 'modal-managing-store',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './modal-managing-store.component.html',
  styleUrls: ['./modal-managing-store.component.scss'],
})
export class ModalManagingStoreComponent
  implements IModal<ModalManagingStoreModel, boolean>
{
  private store = inject(StoresStore);
  private modalService = inject(ModalService);
  private storeId: string = '';
  errorMessage: string = '';
  isSynced: boolean = false;
  syncFrequency: number = 0;
  updatedClicked: boolean = false;
  minFrequency: number = 2;
  maxFrequency: number = 365;
  stepFrequency: number = 1;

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
  isStoreAdded = false;
  setData(data: ModalManagingStoreModel): void {
    this.isSynced = data.isSync;
    this.syncFrequency = data.syncIntervalDays;
    this.storeId = data.storeId;
  }
  getData(): boolean {
    return this.isStoreAdded;
  }
  urlToStore: string = '';
  updateStore() {
    this.isLoading = true;
    this.updatedClicked = true;
    this.store.updateStore({
      id: this.storeId,
      isSync: this.isSynced,
      syncIntervalDays: this.syncFrequency,
    });
  }
}
