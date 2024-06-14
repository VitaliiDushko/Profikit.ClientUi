import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../services/links.service';
import { ModalService } from '../modal/modal.service';
import { UserStore } from '../../store/user.store';
import { IModal } from '../modal/modal-data.interface';
import { ModalAssignProductsToCatBrandModel } from './modal-assigning-products-to-cat-brand.model';
import { RouterLink } from '@angular/router';
import { ColorPickerComponent } from '../common/color-picker/color-picker.component';
import { CategoryStore } from '../../store/categories.store';
import { BrandsStore } from '../../store/brands.store';

@Component({
  selector: 'modal-assign-products-to-cat-brand',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './modal-assigning-products-to-cat-brand.component.html',
  styleUrls: ['./modal-assigning-products-to-cat-brand.component.scss'],
})
export class ModalAssignProductsToCatBrandComponent
  implements IModal<ModalAssignProductsToCatBrandModel, boolean>
{
  name = '';
  get title(): string {
    return this.isForCategory
      ? `ASSIGNING PRODUCTS TO CATEGORY`
      : `ASSIGNING PRODUCTS TO BRAND`;
  }
  isForCategory = true;
  confirmed = false;
  constructor(private modalService: ModalService) {}

  setData(data: ModalAssignProductsToCatBrandModel): void {
    debugger;
    this.isForCategory = data.isForCategory;
    this.name = data.name;
  }

  getData(): boolean {
    return this.confirmed;
  }
}
