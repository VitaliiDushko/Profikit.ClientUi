import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnInit,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { GoodCardComponent } from '../good-card/good-card.component';
import { Good } from '../../models/good.model';
import { ActivatedRoute, Router } from '@angular/router';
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
import { ModalService } from '../modal/modal.service';
import { AppStateStore } from '../../store/app-state.store';
import { GoodsBtnBarComponent } from '../goods-btn-bar/goods-btn-bar.component';
import { SpinnerComponent } from '../spinner/spinner.component';
import { UserStore } from '../../store/user.store';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'goods-grid',
  standalone: true,
  imports: [
    CommonModule,
    GoodCardComponent,
    GoodRowComponent,
    GoodsBtnBarComponent,
    FormsModule,
    SpinnerComponent,
    TranslateModule,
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
      transition('void <=> *', animate(0)), // Adjust time as needed
    ]),
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GoodsGridComponent implements OnInit {
  private readonly appStateStore = inject(AppStateStore);
  private readonly userStore = inject(UserStore);
  private readonly store = inject(GoodsStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly modalService = inject(ModalService);
  private goods = this.store.entities;
  selectedGoods = this.store.selectedGoods;
  selectedCounter = this.store.selectedCounter;
  goodsFilter = this.appStateStore.productsFilter;
  isSelectMode = this.appStateStore.isProductsSelectMode;
  isMenuCollapsed = this.appStateStore.isMenuCollapsed;
  isProductList = this.appStateStore.isProductList;
  isLoading = this.store.isLoading;

  productsCurrentPage = this.appStateStore.productsCurrentPage;
  productsTotalPages = this.appStateStore.productsTotalPages;
  productsItemsOnPage = this.appStateStore.productsItemsOnPage;

  constructor() {
    this.store.emptyStore();
    effect(() => {
      if (this.userStore.selectedProfileId()) {
        console.log('LOADING GOODS...');
        this.store.load();
      }
    });
    effect(() => {
      if (
        this.operationType() != OperationType.None &&
        this.asyncOperationResult() === AsyncOperationResult.Error
      ) {
        this.modalService.close();
        console.log('IN FIRST IF');
        this.snackBar.open(this.messageForFailedAsyncOperation, 'Close', {
          duration: 5000,
          panelClass: ['error-snackbar'],
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      } else if (
        (this.operationType() === OperationType.Update ||
          this.operationType() === OperationType.Remove) &&
        this.asyncOperationResult() === AsyncOperationResult.Success
      ) {
        this.modalService.close();
        console.log('IN SECOND IF');
        this.snackBar.open(this.messageForSuccessAsyncOperation, 'Close', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      }
    });
  }

  filteredGoods = computed(() => {
    const searchValue = this.goodsFilter()?.toLowerCase() || '';
    console.log(`FILTER FOR GOODS = ${searchValue}`);
    const filteredGoods = searchValue
      ? this.goods()?.filter(
          (g) =>
            g.name?.toLowerCase().includes(searchValue) ||
            g.brand?.toLowerCase().includes(searchValue) ||
            g.category?.toLowerCase().includes(searchValue)
        )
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

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const page = params['page'];
      const pageNum = +page;
      if (pageNum) {
        if (!Number.isNaN(pageNum) && pageNum !== this.productsCurrentPage()) {
          this.appStateStore.updateProductPageState(pageNum);
        }
      }
    });
  }

  onCardClick(good: Good) {
    if (this.isSelectMode()) {
      this.selectCard(good.id);
      return;
    }
    this.router.navigate(['/products/details', good.id]);
    // this.router.navigate(['/destination-page', { data: good }]);
  }

  close() {
    this.modalService.close();
  }

  private selectCard(id: string) {
    this.store.selectUnSelectProduct(id);
  }
}
