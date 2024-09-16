import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../modal.service';
import { IModal } from '../modal-data.interface';
import { ModalManageProfilesModel } from './modal-manage-profiles.model';
import { RouterLink } from '@angular/router';
import { ReducedProduct } from '../../../models/reduced-product.model';
import { UserStore } from '../../../store/user.store';
import { ModalAddEditProfileModel } from '../modal-add-edit-profile/modal-add-edit-profile.model';
import { ModalAddEditProfile } from '../modal-add-edit-profile/modal-add-edit-profile.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'modal-manage-profiles',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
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
    return Object.entries(profiles).map(([id, value]) => ({
      id,
      name: value.name,
      scanFrequencyHours: value.scanFrequencyHours,
    }));
  });
  get title(): string {
    return 'MANAGE PROFILES';
  }

  constructor() {}

  setData(data: ModalManageProfilesModel): void {}

  getData(): boolean {
    return true;
  }

  editProfile(profile: {
    id: string;
    name: string;
    scanFrequencyHours: number[];
  }) {
    setTimeout(() => {
      this.modalService.open(
        ModalAddEditProfile,
        {
          noCloseOnBackgroundClick: false,
          middleMode: true,
        },
        {
          existingId: profile.id,
          existingName: profile.name,
          scanFrequencyHours: profile.scanFrequencyHours,
        } as ModalAddEditProfileModel,
        (data: any) => {}
      );
    });
    this.modalService.close();
  }

  createProfile() {
    setTimeout(() => {
      this.modalService.open(
        ModalAddEditProfile,
        {
          noCloseOnBackgroundClick: false,
          middleMode: true,
        },
        {
          existingId: undefined,
        } as ModalAddEditProfileModel,
        (data: any) => {}
      );
    });
    this.modalService.close();
  }

  close() {
    this.modalService.close();
  }
}
