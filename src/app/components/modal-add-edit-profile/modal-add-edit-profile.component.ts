import {
  Component,
  ElementRef,
  ViewChild,
  effect,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../services/links.service';
import { ModalService } from '../modal/modal.service';
import { UserStore } from '../../store/user.store';
import { IModal } from '../modal/modal-data.interface';
import { ModalAddEditProfileModel } from './modal-add-edit-profile.model';
import { RouterLink } from '@angular/router';
import { ColorPickerComponent } from '../common/color-picker/color-picker.component';
import { CategoryStore } from '../../store/categories.store';
import { BrandsStore } from '../../store/brands.store';
import { ModalAssignProductsToCatBrandComponent } from '../modal-assigning-products-to-cat-brand/modal-assigning-products-to-cat-brand.component';
import { ModalAssignProductsToCatBrandModel } from '../modal-assigning-products-to-cat-brand/modal-assigning-products-to-cat-brand.model';

@Component({
  selector: 'modal-add-profile',
  standalone: true,
  imports: [CommonModule, ColorPickerComponent, FormsModule, RouterLink],
  templateUrl: './modal-add-edit-profile.component.html',
  styleUrls: ['./modal-add-edit-profile.component.scss'],
})
export class ModalAddEditProfile
  implements IModal<ModalAddEditProfileModel, boolean>
{
  private readonly userStore = inject(UserStore);
  private existingId: string | undefined;
  selectedName = '';

  get title(): string {
    return `${!this.existingId ? 'ADDING' : 'EDITING'} PROFILE`;
  }
  get btnText(): string {
    return !this.existingId ? 'Add' : 'Save';
  }

  constructor(private modalService: ModalService) {}

  setData(data: ModalAddEditProfileModel): void {
    this.existingId = data.existingId;
    this.selectedName = data.existingName || '';
  }

  getData(): boolean {
    return true;
  }

  close() {
    this.modalService.close();
  }

  addOrEditProfile() {
    console.log('Add or Edit Profile');
    if (this.existingId) {
      this.userStore.updateProfile({
        id: this.existingId,
        name: this.selectedName,
      });
    } else {
      this.userStore.createProfile({
        name: this.selectedName,
        scanFrequencyHours: [1, 2, 3],
      });
    }
    setTimeout(() => {
      this.modalService.close();
    });
  }
}
