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
import { PaginatorComponent } from '../paginator/paginator.component';

@Component({
  selector: 'goods-btn-bar',
  standalone: true,
  templateUrl: './goods-btn-bar.component.html',
  styleUrl: './goods-btn-bar.component.scss',
  imports: [CommonModule, FormsModule, PaginatorComponent],
})
export class GoodsBtnBarComponent {
  private readonly appStateStore = inject(AppStateStore);
  private readonly modalService = inject(ModalService);
  private readonly productsStore = inject(GoodsStore);
  isProductList = this.appStateStore.isProductList;
  selectedCounter = this.productsStore.selectedCounter;
  products = this.productsStore.entities;
  goodsFilter = this.appStateStore.productsFilter;
  currentPage = this.appStateStore.productsCurrentPage;
  itemsOnPage = this.appStateStore.productsItemsOnPage;
  totalPages = this.appStateStore.productsTotalPages;
  isSelectMode = this.appStateStore.isProductsSelectMode;
  totalSelected = this.productsStore.selectedCounter;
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
  }

  ngOnDestroy() {
    this.subscriptions.forEach((s) => s.unsubscribe());
  }

  switchModeToSelectCards() {
    this.appStateStore.updateProductsSelectMode(true);
  }

  switchViewToCards(cardViewRequested: boolean) {
    this.appStateStore.updateProductsView(!cardViewRequested);
  }

  openAddProductModal() {
    this.appStateStore.loadingWithSpinner(true);
    setTimeout(() => {
      this.appStateStore.loadingWithSpinner(false);
    }, 9000);
    // this.modalService.open( //debNow
    //   ModalAddProductComponent,
    //   {
    //     //TO DO
    //     noCloseOnBackgroundClick: false,
    //   },
    //   { data: undefined } as ModalAddProductModel,
    //   (data: any) => {}
    // );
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

  selectAllCardsOnPage() {
    debugger;
    const searchValue = this.goodsFilter()?.toLowerCase() || '';
    const filteredGoods = searchValue
      ? this.products()?.filter((g) =>
          g.name.toLowerCase().includes(searchValue)
        )
      : this.products();
    if (filteredGoods.length <= this.itemsOnPage()) {
      this.productsStore.selectProducts(filteredGoods.map((g) => g.id));
    } else {
      const itemsToSkip = (this.currentPage() - 1) * this.itemsOnPage();
      const goodsOnPage = filteredGoods.slice(
        itemsToSkip,
        this.itemsOnPage() + itemsToSkip
      );
      this.productsStore.selectProducts(goodsOnPage.map((g) => g.id));
    }
  }

  unselectAllCards() {
    this.productsStore.unselectAllProducts();
  }
}
