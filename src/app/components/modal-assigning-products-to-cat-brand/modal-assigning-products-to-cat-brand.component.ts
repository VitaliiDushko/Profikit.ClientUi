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
import {
  BehaviorSubject,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  map,
  switchMap,
} from 'rxjs';
import { ProductsService } from '../../services/products.service';
import { ReducedProduct } from '../../models/reduced-product.model';
import { BrandsService } from '../../services/brands.service';
import { CategoriesService } from '../../services/categories.service';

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
  categoryIdOrBrandId = '';
  isLoading = false;
  get title(): string {
    return this.isForCategory
      ? `ASSIGNING PRODUCTS TO CATEGORY`
      : `ASSIGNING PRODUCTS TO BRAND`;
  }
  isForCategory = true;
  confirmed = false;
  searchSig = signal<string>('');
  selectedProductsChanged = new BehaviorSubject<boolean>(false);
  fetchedProducts = toSignal(
    combineLatest([
      toObservable(this.searchSig).pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((search) =>
          this.productsService.getReducedProducts(
            search,
            this.maxItemsToFetch,
            0,
            this.isForCategory,
            !this.isForCategory
          )
        )
      ),
      this.selectedProductsChanged,
    ]).pipe(
      map(([products, productSelected]) =>
        products.filter(
          (p) => this.selectedProducts.findIndex((sp) => sp.id === p.id) === -1
        )
      )
    )
  );
  selectedProducts: ReducedProduct[] = [];

  constructor(
    private modalService: ModalService,
    private categoriesService: CategoriesService,
    private brandsService: BrandsService
  ) {}

  setData(data: ModalAssignProductsToCatBrandModel): void {
    this.isForCategory = data.isForCategory;
    this.categoryIdOrBrandId = data.categoryIdOrBrandId;
    this.name = data.name;
  }

  getData(): boolean {
    return this.confirmed;
  }

  addProductToCategory(product: ReducedProduct): void {
    product.selected = true;
    this.selectedProducts.unshift(product);
    this.selectedProductsChanged.next(true);
  }

  removeProductFromCategory(product: ReducedProduct): void {
    product.selected = false;
    this.selectedProducts = this.selectedProducts.filter(
      (p) => p.id !== product.id
    );
    this.selectedProductsChanged.next(true);
  }

  saveChanges(): void {
    if (this.selectedProducts.length > 0) {
      this.isLoading = true;
      debugger;
      if (this.isForCategory) {
        this.categoriesService
          .assignProductsToCategory(
            this.categoryIdOrBrandId,
            this.selectedProducts.map((p) => p.id)
          )
          .subscribe((res) => {
            this.isLoading = !res;
            this.modalService.close();
          });
      } else {
        this.brandsService
          .assignProductsToBrand(
            this.categoryIdOrBrandId,
            this.selectedProducts.map((p) => p.id)
          )
          .subscribe((res) => {
            this.isLoading = !res;
            this.modalService.close();
          });
      }
    }
  }
}
