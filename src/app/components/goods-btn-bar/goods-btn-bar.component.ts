import { Component, computed, inject, signal } from '@angular/core';
import { AppStateStore } from '../../store/app-state.store';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Subscription, debounceTime, distinctUntilChanged } from 'rxjs';
import { ModalService } from '../modal/modal.service';
import { ModalAddProductComponent } from '../modal-add-product/modal-add-product.component';
import { ModalAddProductModel } from '../modal-add-product/modal-add-product.model';
import { ModalConfirm } from '../modal-confirm/modal-confirm.component';
import { ModalConfirmModel } from '../modal-confirm/modal-confirm.model';
import { GoodsStore } from '../../store/goods.store';

@Component({
  selector: 'goods-btn-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './goods-btn-bar.component.html',
  styleUrl: './goods-btn-bar.component.scss',
})
export class GoodsBtnBarComponent {
  private readonly appStateStore = inject(AppStateStore);
  private readonly modalService = inject(ModalService);
  private readonly productsStore = inject(GoodsStore);
  isProductList = this.appStateStore.isProductList;
  selectedCounter = this.productsStore.selectedCounter;
  products = this.productsStore.entities;
  currentPage = this.appStateStore.productsCurrentPage;
  itemsOnPage = this.appStateStore.productsItemsOnPage;
  totalPages = this.appStateStore.productsTotalPages;
  possibleItemsOnPage = [10, 20, 50, 100];

  selectMode = false;
  searchSig = signal<string>('');
  searchSigToObserve = toObservable(this.searchSig).pipe(
    debounceTime(300),
    distinctUntilChanged()
  );
  subscriptions: Subscription[] = [];

  ngOnInit() {
    this.subscriptions.push(
      this.searchSigToObserve.subscribe((res) =>
        this.appStateStore.updateProductsFilter(res)
      )
    );
    this.appStateStore.updateProductPageState(undefined, undefined, 10);
  }

  ngOnDestroy() {
    this.subscriptions.forEach((s) => s.unsubscribe());
  }

  onItemsOnPageSelected(target: any) {
    const itemsOnPage = +target.value;
    const productTotalPages = Math.ceil(this.products().length / itemsOnPage);
    this.appStateStore.updateProductPageState(
      undefined,
      productTotalPages,
      +target.value
    );
  }

  pages = computed(() => {
    const arr = Array.from({ length: this.totalPages() }, (v, i) =>
      (i + 1).toString()
    );
    if (arr.length <= 7) {
      return arr;
    }
    const pageNumber = this.currentPage();
    if (pageNumber < 5) {
      const res = arr.slice(0, 5);
      res.push('...');
      res.push(arr[arr.length - 1]);
      return res;
    } else if (pageNumber < this.totalPages() - 3) {
      const res = [];
      res.push('1');
      res.push('...');
      res.push((pageNumber - 1).toString());
      res.push(pageNumber.toString());
      res.push((pageNumber + 1).toString());
      res.push('...');
      res.push(arr[arr.length - 1]);
    }
    return ['1', '...', ...arr.slice(arr.length - 6, 5)];
  });

  onPreviousPageClick() {
    let currentPage = this.currentPage();
    if (currentPage === 1) {
      return;
    }
    currentPage = currentPage - 1;
    this.appStateStore.updateProductPageState(currentPage);
  }

  onNextPageClick() {
    let currentPage = this.currentPage();
    if (currentPage === this.totalPages()) {
      return;
    }
    currentPage = currentPage + 1;
    this.appStateStore.updateProductPageState(currentPage);
  }

  switchModeToSelectCards() {
    this.appStateStore.updateProductsSelectMode(true);
  }

  switchViewToCards(cardViewRequested: boolean) {
    this.appStateStore.updateProductsView(!cardViewRequested);
  }

  openAddProductModal() {
    this.modalService.open(
      ModalAddProductComponent,
      {
        //TO DO
        noCloseOnBackgroundClick: false,
      },
      { data: undefined } as ModalAddProductModel,
      (data: any) => {}
    );
  }

  removeSelectedProducts() {
    this.modalService.open(
      ModalConfirm,
      {
        noCloseOnBackgroundClick: true,
        smallMode: true,
      },
      {
        title: 'Confirm removal',
        message: `Are you sure you want to delete ${this.selectedCounter()} selected products?`,
      } as ModalConfirmModel,
      (confirmed: boolean) => {
        if (confirmed) {
          this.productsStore.removeSelectedProducts();
        }
      }
    );
  }

  switchToRegularMode() {
    this.productsStore.unselectAllProducts();
    this.appStateStore.updateProductsSelectMode(false);
  }

  selectAllCards() {
    this.productsStore.selectAllProducts();
  }

  unselectAllCards() {
    this.productsStore.unselectAllProducts();
  }
}
