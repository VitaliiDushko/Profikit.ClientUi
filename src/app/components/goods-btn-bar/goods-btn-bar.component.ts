import { Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Subscription, debounceTime, distinctUntilChanged } from 'rxjs';
import { ModalService } from '../modal/modal.service';
import { ModalAddProductComponent } from '../modal/modal-add-product/modal-add-product.component';
import { ModalAddProductModel } from '../modal/modal-add-product/modal-add-product.model';
import { ModalConfirm } from '../modal/modal-confirm/modal-confirm.component';
import { ModalConfirmModel } from '../modal/modal-confirm/modal-confirm.model';
import { GoodsStore } from '../../store/goods.store';
import { AppStateStore } from '../../store/app-state.store';
import { PaginatorComponent } from '../paginator/paginator.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ModalAutoSearchComponent } from '../modal/modal-auto-search/modal-auto-search.component';
import { ModalAutoSearchModel } from '../modal/modal-auto-search/modal-auto-search.model';

@Component({
  selector: 'goods-btn-bar',
  standalone: true,
  templateUrl: './goods-btn-bar.component.html',
  styleUrl: './goods-btn-bar.component.scss',
  imports: [CommonModule, FormsModule, TranslateModule, PaginatorComponent],
})
export class GoodsBtnBarComponent {
  private readonly appStateStore = inject(AppStateStore);
  private readonly modalService = inject(ModalService);
  private readonly productsStore = inject(GoodsStore);
  private readonly translator = inject(TranslateService);
  isProductList = this.appStateStore.isProductList;
  selectedCounter = this.productsStore.selectedCounter;
  products = this.productsStore.entities;
  goodsFilter = this.appStateStore.productsFilter;
  currentPage = this.appStateStore.productsCurrentPage;
  itemsOnPage = this.appStateStore.productsItemsOnPage;
  totalPages = this.appStateStore.productsTotalPages;
  isSelectMode = this.appStateStore.isProductsSelectMode;
  totalSelected = this.productsStore.selectedCounter;
  selectedProducts = this.productsStore.selectedGoods;
  selectedLanguage = this.appStateStore.selectedLanguage;
  subscriptions: Subscription[] = [];

  ngOnInit() {}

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
    this.modalService.open(
      ModalAddProductComponent,
      {
        noCloseOnBackgroundClick: true,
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
        title: this.translator.instant(
          'PAGES.PRODUCTS.COMPONENTS.MODAL_DELETE_PRODUCTS.TITLE'
        ),
        message: this.translator
          .instant(
            'PAGES.PRODUCTS.COMPONENTS.MODAL_DELETE_PRODUCTS.DESCRIPTION'
          )
          .replace('<value>', this.selectedCounter().toString()),
      } as ModalConfirmModel,
      ({ confirmed, data }) => {
        if (confirmed) {
          this.productsStore.removeSelectedProducts();
        }
      }
    );
  }

  openAutoSearchModal(forWholeProfile: boolean = false) {
    this.modalService.open(
      ModalAutoSearchComponent,
      {
        noCloseOnBackgroundClick: true,
        tallMode: true,
      },
      {
        productIds: forWholeProfile
          ? undefined
          : Object.keys(this.selectedProducts()),
      } as ModalAutoSearchModel,
      () => {
        console.log('Auto search modal closed');
      }
    );
  }

  switchToRegularMode() {
    this.productsStore.unselectAllProducts();
    this.appStateStore.updateProductsSelectMode(false);
  }

  selectAllCardsOnPage() {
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
