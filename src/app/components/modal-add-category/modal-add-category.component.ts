import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../services/links.service';
import { ModalService } from '../modal/modal.service';
import { UserStore } from '../../store/user.store';
import { IModal } from '../modal/modal-data.interface';
import { ModalAddCategoryModel } from './modal-add-category.model';
import { RouterLink } from '@angular/router';
import { ColorPickerComponent } from '../color-picker/color-picker.component';
import { CategoryStore } from '../../store/categories.store';

@Component({
  selector: 'modal-add-category',
  standalone: true,
  imports: [CommonModule, ColorPickerComponent, FormsModule, RouterLink],
  templateUrl: './modal-add-category.component.html',
  styleUrls: ['./modal-add-category.component.scss'],
})
export class ModalAddCategory
  implements IModal<ModalAddCategoryModel, boolean>
{
  private categoriesStore = inject(CategoryStore);
  private userStore = inject(UserStore);
  selectedColor = '';

  onColorSelected(color: string) {
    this.selectedColor = color;
    console.log('Selected Color:', color);
  }

  selectedName = '';
  title = '';
  message = '';
  confirmed = false;
  constructor(private modalService: ModalService) {}

  setData(data: ModalAddCategoryModel): void {
    this.title = data.title.toUpperCase();
    this.message = data.message;
  }

  getData(): boolean {
    return this.confirmed;
  }

  addCategory() {
    const profiles = this.userStore.profiles();
    if (profiles) {
      const profileIds = Object.keys(profiles);
      this.categoriesStore.addCategory({
        name: this.selectedName,
        profileId: profileIds[0],
        color: this.selectedColor,
      });
    }
    this.modalService.close();
  }

  addCategoryAndAssignProduct() {}
}
