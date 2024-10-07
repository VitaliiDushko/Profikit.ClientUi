import {
  Component,
  ElementRef,
  OnInit,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../modal.service';
import { IModal } from '../modal-data.interface';
import { ModalAssignProductsToCatBrandModel } from './modal-assigning-products-to-cat-brand.model';
import { RouterLink } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import {
  BehaviorSubject,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  forkJoin,
  map,
  switchMap,
} from 'rxjs';
import { ProductsService } from '../../../services/products.service';
import { ReducedProduct } from '../../../models/reduced-product.model';
import { BrandsService } from '../../../services/brands.service';
import { CategoriesService } from '../../../services/categories.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'modal-assign-products-to-cat-brand',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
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
      ? 'PAGES.CATEGORIES_BRANDS.MODAL_ASSIGN_PRODUCTS.CAT_TITLE'
      : 'PAGES.CATEGORIES_BRANDS.MODAL_ASSIGN_PRODUCTS.BRAND_TITLE';
  }
  isForCategory = true;
  isForNewBrandOrCategory = false;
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
            undefined,
            undefined,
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
  productsToUnassign: ReducedProduct[] = [];

  constructor(
    private modalService: ModalService,
    private categoriesService: CategoriesService,
    private brandsService: BrandsService
  ) {}

  setData(data: ModalAssignProductsToCatBrandModel): void {
    this.isForCategory = data.isForCategory;
    this.categoryIdOrBrandId = data.categoryIdOrBrandId;
    this.name = data.name;
    this.isForNewBrandOrCategory = data.isForNewBrandOrCategory;
    if (!this.isForNewBrandOrCategory) {
      this.getAssignedProducts();
    }
  }

  getAssignedProducts(): void {
    this.isLoading = true;
    this.productsService
      .getReducedProducts(
        undefined,
        undefined,
        0,
        this.isForCategory ? this.categoryIdOrBrandId : undefined,
        this.isForCategory ? undefined : this.categoryIdOrBrandId
      )
      .subscribe({
        next: (products) => {
          products.forEach((p) => (p.assigned = true));
          this.selectedProducts = products;
          this.isLoading = false;
        },
        error: (err) => {
          console.error(err);
          this.isLoading = false;
        },
      });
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
    if (product.assigned) {
      this.productsToUnassign.push(product);
    }
    this.selectedProducts = this.selectedProducts.filter(
      (p) => p.id !== product.id
    );
    this.selectedProductsChanged.next(true);
  }

  saveChanges(): void {
    this.isLoading = true;
    const unassignedProductIds = this.selectedProducts
      .filter((p) => !p.assigned)
      .map((p) => p.id);
    const requests = [];
    if (unassignedProductIds.length > 0 && this.isForCategory) {
      requests.push(
        this.categoriesService.assignProductsToCategory(
          this.categoryIdOrBrandId,
          unassignedProductIds
        )
      );
    } else if (unassignedProductIds.length > 0 && !this.isForCategory) {
      requests.push(
        this.brandsService.assignProductsToBrand(
          this.categoryIdOrBrandId,
          unassignedProductIds
        )
      );
    }
    if (this.productsToUnassign.length > 0 && this.isForCategory) {
      requests.push(
        this.categoriesService.assignProductsToCategory(
          null,
          this.productsToUnassign.map((p) => p.id)
        )
      );
    } else if (this.productsToUnassign.length > 0 && !this.isForCategory) {
      requests.push(
        this.brandsService.assignProductsToBrand(
          null,
          this.productsToUnassign.map((p) => p.id)
        )
      );
    }
    if (requests.length > 0) {
      forkJoin(requests).subscribe({
        next: () => {
          this.modalService.close();
        },
        error: (err) => {
          console.error(err);
          this.modalService.close();
        },
      });
    } else {
      this.modalService.close();
    }
  }

  close() {
    this.modalService.close();
  }
}
