import { Component, inject, signal } from '@angular/core';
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
