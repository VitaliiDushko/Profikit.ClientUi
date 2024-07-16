import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../../services/links.service';
import { ModalService } from '../modal.service';
import { UserStore } from '../../../store/user.store';
import { IModal } from '../modal-data.interface';
import { ModalAddMyStoreModel } from './modal-add-my-store.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'modal-add-my-store',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './modal-add-my-store.component.html',
  styleUrls: ['./modal-add-my-store.component.scss'],
})
export class ModalAddMyStoreComponent
  implements IModal<ModalAddMyStoreModel, void>
{
  private userStore = inject(UserStore);
  errorMessage: string = '';
  constructor(
    private modalService: ModalService,
    private linksService: LinksService
  ) {}

  setData(data: ModalAddMyStoreModel): void {}
  getData(): void {}
  urlToStore: string = '';
  addMyStore() {
    this.linksService.addMyStore(this.urlToStore).subscribe({
      next: (res) => {
        this.modalService.close();
        console.log(res);
      },
      error: (err) => {
        debugger;
        this.errorMessage =
          '* Error occured while adding store. Please try again.';
        console.log(err);
      },
    });
  }
}
