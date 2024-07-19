import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../../services/links.service';
import { ModalService } from '../modal.service';
import { UserStore } from '../../../store/user.store';
import { IModal } from '../modal-data.interface';
import { ModalManagingStoreModel } from './modal-managing-store.model';
import { RouterLink } from '@angular/router';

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
  private userStore = inject(UserStore);
  errorMessage: string = '';
  isSynced: boolean = false;
  syncFrequency: number = 0;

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

  constructor(
    private modalService: ModalService,
    private linksService: LinksService
  ) {}

  isLoading = false;
  isStoreAdded = false;
  setData(data: ModalManagingStoreModel): void {}
  getData(): boolean {
    return this.isStoreAdded;
  }
  urlToStore: string = '';
  addMyStore() {
    this.isLoading = true;
    this.linksService.addMyStore(this.urlToStore).subscribe({
      next: (res) => {
        this.isStoreAdded = true;
        this.modalService.close();
        console.log(res);
      },
      error: (err) => {
        this.errorMessage =
          '* Error occured while adding store. Please try again.';
        console.log(err);
        this.isLoading = false;
      },
    });
  }

  onFrequencySelected(event: any) {}
}
