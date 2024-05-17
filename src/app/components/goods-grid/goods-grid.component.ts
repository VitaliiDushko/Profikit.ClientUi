import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { GoodCardComponent } from '../good-card/good-card.component';
import { Good } from '../../models/good.model';
import { ProductsService } from '../../services/products.service';
import { Router } from '@angular/router';
import { GoodsStore } from '../../store/goods.store';
import { GoodRowComponent } from '../good-row/good-row.component';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map, tap } from 'rxjs';
import { ModalService } from '../modal/modal.service';
import { ModalAddProductComponent } from '../modal-add-product/modal-add-product.component';
import { AppStateStore } from '../../store/app-state.store';
import { ModalAddProductModel } from '../modal-add-product/modal-add-product.model';
import { ModalConfirm } from '../modal-confirm/modal-confirm.component';
import { ModalConfirmModel } from '../modal-confirm/modal-confirm.model';
import { GoodsBtnBarComponent } from '../goods-btn-bar/goods-btn-bar.component';

@Component({
  selector: 'goods-grid',
  standalone: true,
  imports: [
    CommonModule,
    GoodCardComponent,
    GoodRowComponent,
    GoodsBtnBarComponent,
    FormsModule,
  ],
  templateUrl: './goods-grid.component.html',
  styleUrl: './goods-grid.component.scss',
  animations: [
    trigger('fadeInOut', [
      state(
        'void',
        style({
          opacity: 0,
        })
      ),
      transition('void <=> *', animate(200)), // Adjust time as needed
    ]),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoodsGridComponent implements OnInit {
  private readonly appStateStore = inject(AppStateStore);
  private readonly store = inject(GoodsStore);
  private readonly router = inject(Router);
  private readonly modalService = inject(ModalService);
  private goods = this.store.entities;
  selectedGoods = this.store.selectedGoods;
  selectedCounter = this.store.selectedCounter;
  goodsFilter = this.appStateStore.productsFilter;
  isSelectMode = this.appStateStore.isProductsSelectMode;
  screenWidth: number = 0;
  isMenuCollapsed = this.appStateStore.isMenuCollapsed;
  isProductList = this.appStateStore.isProductList;

  productsCurrentPage = this.appStateStore.productsCurrentPage;
  productsTotalPages = this.appStateStore.productsTotalPages;
  productsItemsOnPage = this.appStateStore.productsItemsOnPage;

  constructor() {
    this.onResize();
  }

  @HostListener('window:resize')
  onResize() {
    this.screenWidth = window.innerWidth;
  }

  filteredGoods = computed(() => {
    const searchValue = this.goodsFilter()?.toLowerCase() || '';
    const filteredGoods = searchValue
      ? this.goods()?.filter((g) => g.name.toLowerCase().includes(searchValue))
      : this.goods();
    if (filteredGoods.length <= this.productsItemsOnPage()) {
      return filteredGoods;
    } else {
      const itemsToSkip =
        (this.productsCurrentPage() - 1) * this.productsItemsOnPage();
      const result = filteredGoods.slice(
        itemsToSkip,
        this.productsItemsOnPage() + itemsToSkip
      );
      console.log(
        `ITEMS TO SKIP = ${itemsToSkip}, products on page ${this.productsItemsOnPage()} filtered product length = ${
          filteredGoods.length
        } ON PAGE = ${result.length}`
      );
      return result;
    }
  });

  ngOnInit(): void {}

  onCardClick(good: Good) {
    if (this.isSelectMode()) {
      this.selectCard(good.id);
      return;
    }
    this.router.navigate(['/products/details', good.id]);
    // this.router.navigate(['/destination-page', { data: good }]);
  }

  getThreeOrFourColsClass() {
    const menuCollapsed = this.isMenuCollapsed();
    if (this.screenWidth > 1900) {
      return 'cols4';
    } else if (menuCollapsed && this.screenWidth > 1790) {
      return 'cols4';
    } else {
      return 'cols3';
    }
  }

  // openModalTemplate(view: TemplateRef<Element>) {
  //   this.modalService.open(this.vcr, view, {
  //     animations: {
  //       modal: {
  //         enter: 'enter-slide-down 0.8s',
  //       },
  //       overlay: {
  //         enter: 'fade-in 0.8s',
  //         leave: 'fade-out 0.3s forwards',
  //       },
  //     },
  //     size: {
  //       width: '40rem',
  //     },
  //   });
  // }

  close() {
    this.modalService.close();
  }

  private selectCard(id: string) {
    this.store.selectUnSelectProduct(id);
  }
}
