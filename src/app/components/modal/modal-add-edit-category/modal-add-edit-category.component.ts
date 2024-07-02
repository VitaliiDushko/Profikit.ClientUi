import {
  Component,
  ElementRef,
  ViewChild,
  effect,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../modal.service';
import { UserStore } from '../../../store/user.store';
import { IModal } from '../modal-data.interface';
import { ModalAddCategoryOrBrandModel } from './modal-add-edit-category.model';
import { RouterLink } from '@angular/router';
import { ColorPickerComponent } from '../../common/color-picker/color-picker.component';
import { CategoryStore } from '../../../store/categories.store';
import { BrandsStore } from '../../../store/brands.store';
import { ModalAssignProductsToCatBrandComponent } from '../modal-assigning-products-to-cat-brand/modal-assigning-products-to-cat-brand.component';
import { ModalAssignProductsToCatBrandModel } from '../modal-assigning-products-to-cat-brand/modal-assigning-products-to-cat-brand.model';

@Component({
  selector: 'modal-add-category',
  standalone: true,
  imports: [CommonModule, ColorPickerComponent, FormsModule, RouterLink],
  templateUrl: './modal-add-edit-category.component.html',
  styleUrls: ['./modal-add-edit-category.component.scss'],
})
export class ModalAddCategory
  implements IModal<ModalAddCategoryOrBrandModel, boolean>
{
  private categoriesStore = inject(CategoryStore);
  private brandsStore = inject(BrandsStore);
  private userStore = inject(UserStore);
  private existingId: string | undefined;
  private openAssigningModalRequested = false;
  private isBrandsLoading = this.brandsStore.isLoading;
  private isCategoriesLoading = this.categoriesStore.isLoading;
  private lastAddedBrandId = this.brandsStore.lastAddedId;
  private lastAddedCategoryId = this.categoriesStore.lastAddedId;
  selectedColor = '#d9d9d9';

  colorsToSelectFrom = [
    '#d9d9d9',
    '#f2b50f',
    '#e0817e',
    '#a8c261',
    '#72cc7c',
    '#71c4c7',
    '#978ef5',
    '#d07ee0',
    '#e07eb2',
    '#c7ad71',
    '#a37c7c',
  ];

  onColorSelected(color: string) {
    this.selectedColor = color;
    console.log('Selected Color:', color);
  }

  selectedName = '';

  get title(): string {
    return `${!this.existingId ? 'ADDING' : 'EDITING'} ${
      this.isForCategory ? 'CATEGORY' : 'BRAND'
    }`;
  }
  get frstLabel(): string {
    return `Name of ${this.isForCategory ? 'Category' : 'Brand'}`;
  }
  get scnLabel(): string {
    return `Color of ${this.isForCategory ? 'Category' : 'Brand'}`;
  }
  get frstBtnName(): string {
    return `${!this.existingId ? 'Add' : 'Update'} ${
      this.isForCategory ? 'category' : 'brand'
    }`;
  }
  get scnBtnName(): string {
    return `${!this.existingId ? 'Add' : 'Update'} ${
      this.isForCategory ? 'category' : 'brand'
    } & assign products`;
  }
  isForCategory = true;
  confirmed = false;
  constructor(private modalService: ModalService) {
    effect(() => {
      const lastAddedId = this.lastAddedCategoryId();
      const isLoading = this.isCategoriesLoading();
      if (
        this.openAssigningModalRequested &&
        !isLoading &&
        (this.existingId || lastAddedId)
      ) {
        setTimeout(() => {
          this.modalService.open(
            ModalAssignProductsToCatBrandComponent,
            {
              noCloseOnBackgroundClick: false,
            },
            {
              isForCategory: this.isForCategory,
              name: this.selectedName,
              isForNewBrandOrCategory: !this.existingId,
              categoryIdOrBrandId: this.existingId || lastAddedId,
            } as ModalAssignProductsToCatBrandModel,
            (data: any) => {}
          );
        });
        this.modalService.close();
      }
    });
    effect(() => {
      const lastAddedId = this.lastAddedBrandId();
      const isLoading = this.isBrandsLoading();
      if (
        this.openAssigningModalRequested &&
        !isLoading &&
        (this.existingId || lastAddedId)
      ) {
        setTimeout(() => {
          this.modalService.open(
            ModalAssignProductsToCatBrandComponent,
            {
              noCloseOnBackgroundClick: false,
            },
            {
              isForCategory: this.isForCategory,
              name: this.selectedName,
              isForNewBrandOrCategory: !this.existingId,
              categoryIdOrBrandId: this.existingId || lastAddedId,
            } as ModalAssignProductsToCatBrandModel,
            (data: any) => {}
          );
        });
        this.modalService.close();
      }
    });
  }

  setData(data: ModalAddCategoryOrBrandModel): void {
    this.isForCategory = data.isForCategory;
    this.existingId = data.existingId;
    if (this.existingId) {
      const cb = this.isForCategory
        ? this.categoriesStore.entities().find((c) => c.id === this.existingId)
        : this.brandsStore.entities().find((c) => c.id === this.existingId);
      if (cb) {
        this.selectedName = cb.name;
        this.selectedColor = cb.color;
      }
    }
  }

  getData(): boolean {
    return this.confirmed;
  }

  addCategoryOrBrand(closeModal = true) {
    if (this.existingId) {
      if (this.isForCategory) {
        this.categoriesStore.updateCategory({
          id: this.existingId,
          name: this.selectedName,
          color: this.selectedColor,
        });
      } else {
        this.brandsStore.updateBrand({
          id: this.existingId,
          name: this.selectedName,
          color: this.selectedColor,
        });
      }
    } else {
      if (this.isForCategory) {
        this.categoriesStore.addCategory({
          name: this.selectedName,
          color: this.selectedColor,
        });
      } else {
        this.brandsStore.addBrand({
          name: this.selectedName,
          color: this.selectedColor,
        });
      }
    }
    if (closeModal) {
      this.modalService.close();
    }
  }

  addCatOrBrandAndAssignPdts() {
    this.addCategoryOrBrand(false);
    this.openAssigningModalRequested = true;
  }
}
