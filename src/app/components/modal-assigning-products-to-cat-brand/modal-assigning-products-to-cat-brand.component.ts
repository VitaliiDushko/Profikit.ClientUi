import {
  Component,
  ElementRef,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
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
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, map, switchMap } from 'rxjs';
import { ProductsService } from '../../services/products.service';
import { ReducedProduct } from '../../models/reduced-product.model';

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
  private readonly productsService = inject(ProductsService);
  private readonly maxItemsToFetch = 100;
  name = '';
  get title(): string {
    return this.isForCategory
      ? `ASSIGNING PRODUCTS TO CATEGORY`
      : `ASSIGNING PRODUCTS TO BRAND`;
  }
  isForCategory = true;
  confirmed = false;
  searchSig = signal<string>('');
  fetchedProducts = toSignal(
    toObservable(this.searchSig).pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((search) =>
        this.productsService
          .getReducedProducts(
            search,
            this.maxItemsToFetch,
            0,
            this.isForCategory,
            !this.isForCategory
          )
          .pipe(map((products) => products.filter((p) => !p.selected)))
      )
    )
  );
  selectedProducts: ReducedProduct[] = [];

  constructor(private modalService: ModalService) {}

  setData(data: ModalAssignProductsToCatBrandModel): void {
    this.isForCategory = data.isForCategory;
    this.name = data.name;
  }

  getData(): boolean {
    return this.confirmed;
  }

  addProductToCategory(product: ReducedProduct): void {
    product.selected = true;
    this.selectedProducts.push(product);
  }

  removeProductFromCategory(product: ReducedProduct): void {
    product.selected = false;
    this.selectedProducts = this.selectedProducts.filter(
      (p) => p.id !== product.id
    );
  }

  // items = [1, 2];
  items = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21,
    22, 23, 24, 25, 26, 27, 28, 29, 30,
  ];
}
