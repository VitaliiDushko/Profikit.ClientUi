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
import { ModalAddCategoryOrBrandModel } from './modal-add-category.model';
import { RouterLink } from '@angular/router';
import { ColorPickerComponent } from '../common/color-picker/color-picker.component';
import { CategoryStore } from '../../store/categories.store';
import { BrandsStore } from '../../store/brands.store';
import { ModalAssignProductsToCatBrandComponent } from '../modal-assigning-products-to-cat-brand/modal-assigning-products-to-cat-brand.component';
import { ModalAssignProductsToCatBrandModel } from '../modal-assigning-products-to-cat-brand/modal-assigning-products-to-cat-brand.model';

@Component({
  selector: 'modal-add-category',
  standalone: true,
  imports: [CommonModule, ColorPickerComponent, FormsModule, RouterLink],
  templateUrl: './modal-add-category.component.html',
  styleUrls: ['./modal-add-category.component.scss'],
})
export class ModalAddCategory
  implements IModal<ModalAddCategoryOrBrandModel, boolean>
{
  private categoriesStore = inject(CategoryStore);
  private brandsStore = inject(BrandsStore);
  private userStore = inject(UserStore);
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
    return this.isForCategory ? 'ADDING CATEGORY' : 'ADDING BRAND';
  }
  get frstLabel(): string {
    return this.isForCategory ? 'Name of category' : 'Name of Brand';
  }
  get scnLabel(): string {
    return this.isForCategory ? 'Color of category' : 'Color of brand';
  }
  get frstBtnName(): string {
    return this.isForCategory ? 'Add category' : 'Add Brand';
  }
  get scnBtnName(): string {
    return this.isForCategory
      ? 'Add category & assign products'
      : 'Add brand & assign products';
  }
  isForCategory = true;
  confirmed = false;
  constructor(private modalService: ModalService) {
    effect(() => {
      debugger;
      const lastAddedId = this.lastAddedCategoryId();
      const isLoading = this.isCategoriesLoading();
      if (this.openAssigningModalRequested && !isLoading && lastAddedId) {
        setTimeout(() => {
          this.modalService.open(
            ModalAssignProductsToCatBrandComponent,
            {
              noCloseOnBackgroundClick: false,
            },
            {
              isForCategory: this.isForCategory,
              name: this.selectedName,
              categoryIdOrBrandId: lastAddedId,
            } as ModalAssignProductsToCatBrandModel,
            (data: any) => {}
          );
        });
        this.modalService.close();
      }
    });
    effect(() => {
      debugger;
      const lastAddedId = this.lastAddedBrandId();
      const isLoading = this.isBrandsLoading();
      if (this.openAssigningModalRequested && !isLoading && lastAddedId) {
        setTimeout(() => {
          this.modalService.open(
            ModalAssignProductsToCatBrandComponent,
            {
              noCloseOnBackgroundClick: false,
            },
            {
              isForCategory: this.isForCategory,
              name: this.selectedName,
              categoryIdOrBrandId: lastAddedId,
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
  }

  getData(): boolean {
    return this.confirmed;
  }

  addCategoryOrBrand(closeModal = true) {
    const profiles = this.userStore.profiles();
    if (profiles) {
      const profileIds = Object.keys(profiles);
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
