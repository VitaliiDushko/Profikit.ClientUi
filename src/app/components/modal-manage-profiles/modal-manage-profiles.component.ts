import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../modal/modal.service';
import { IModal } from '../modal/modal-data.interface';
import { ModalManageProfilesModel } from './modal-manage-profiles.model';
import { RouterLink } from '@angular/router';
import { ReducedProduct } from '../../models/reduced-product.model';
import { UserStore } from '../../store/user.store';

@Component({
  selector: 'modal-manage-profiles',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './modal-manage-profiles.component.html',
  styleUrls: ['./modal-manage-profiles.component.scss'],
})
export class ModalManageProfilesComponent
  implements IModal<ModalManageProfilesModel, boolean>
{
  private readonly userStore = inject(UserStore);
  private readonly modalService = inject(ModalService);
  private profiles = this.userStore.profiles;
  profileObjects = computed(() => {
    const profiles = this.profiles();
    if (profiles === undefined) {
      return [];
    }
    return Object.entries(profiles).map(([id, value]) => ({ id, value }));
  });
  isLoading = false;
  get title(): string {
    return 'MANAGE PROFILES';
  }

  constructor() {}

  setData(data: ModalManageProfilesModel): void {}

  getData(): boolean {
    return true;
  }

  editProfile(id: string) {
    console.log('removeProfile', id);
  }

  close() {
    this.modalService.close();
  }
}
