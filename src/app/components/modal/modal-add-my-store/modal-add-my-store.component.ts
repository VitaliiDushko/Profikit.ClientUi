import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../../services/links.service';
import { ModalService } from '../modal.service';
import { UserStore } from '../../../store/user.store';
import { IModal } from '../modal-data.interface';
import { ModalAddMyStoreModel } from './modal-add-my-store.model';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'modal-add-my-store',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
  templateUrl: './modal-add-my-store.component.html',
  styleUrls: ['./modal-add-my-store.component.scss'],
})
export class ModalAddMyStoreComponent
  implements IModal<ModalAddMyStoreModel, boolean>
{
  private userStore = inject(UserStore);
  errorMessage: string = '';
  constructor(
    private modalService: ModalService,
    private linksService: LinksService
  ) {}

  isLoading = false;
  isStoreAdded = false;
  setData(data: ModalAddMyStoreModel): void {}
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
  close() {
    this.modalService.close();
  }
}
