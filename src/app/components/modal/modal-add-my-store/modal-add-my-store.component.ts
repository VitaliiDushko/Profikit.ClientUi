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
export class ModalAddProductComponent
  implements IModal<ModalAddMyStoreModel, void>
{
  private userStore = inject(UserStore);

  constructor(
    private modalService: ModalService,
    private linksService: LinksService
  ) {}

  setData(data: ModalAddMyStoreModel): void {}
  getData(): void {}

  addMyStore() {
    this.links = this.rawLinks.split('\n');
    this.linksService
      .addLinks({
        manualLinks: this.links,
        file: this.selectedFile,
        profileId: this.userStore.selectedProfileId()!,
      })
      .subscribe({
        next: (res) => {},
        error: (err) => {},
      });
  }
}
