import { Component, computed, effect, inject, signal } from '@angular/core';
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
import { AppStateStore } from '../../store/app-state.store';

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
  isSelectMode = this.appStateStore.isProductsSelectMode;
  possibleItemsOnPage = [10, 20, 50, 100];
  itemsOnPageSelected = 10;
  searchSig = signal<string>('');
  searchSigToObserve = toObservable(this.searchSig).pipe(
    debounceTime(300),
    distinctUntilChanged()
  );
  subscriptions: Subscription[] = [];

  constructor() {
    effect(
      () => {
        if (this.products().length) {
          const productTotalPages = Math.ceil(
            this.products().length / this.itemsOnPageSelected
          );
          this.appStateStore.updateProductPageState(
            undefined,
            productTotalPages,
            this.itemsOnPageSelected
          );
        }
      },
      { allowSignalWrites: true }
    );
  }

  ngOnInit() {
    this.subscriptions.push(
      this.searchSigToObserve.subscribe((res) =>
        this.appStateStore.updateProductsFilter(res)
      )
    );
  }

  ngOnDestroy() {
    this.subscriptions.forEach((s) => s.unsubscribe());
  }

  onItemsOnPageSelected(target: any) {
    const itemsOnPage = +target.value;
    this.itemsOnPageSelected = itemsOnPage;
    const productTotalPages = Math.ceil(this.products().length / itemsOnPage);
    this.appStateStore.updateProductPageState(
      1,
      productTotalPages,
      itemsOnPage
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
      return [...arr.slice(0, 5), '...', arr[arr.length - 1]];
    } else if (pageNumber < this.totalPages() - 3) {
      return [
        '1',
        '...',
        (pageNumber - 1).toString(),
        pageNumber.toString(),
        (pageNumber + 1).toString(),
        '...',
        arr[arr.length - 1],
      ];
    }
    return ['1', '...', ...arr.slice(arr.length - 6, arr.length)];
  });

  pageNumberClicked(pageNumber: string) {
    debugger;
    const pageNum = +pageNumber;
    if (!Number.isNaN(pageNum) && pageNum !== this.currentPage()) {
      this.appStateStore.updateProductPageState(pageNum);
    }
  }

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
