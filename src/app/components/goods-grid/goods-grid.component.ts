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

@Component({
  selector: 'goods-grid',
  standalone: true,
  imports: [CommonModule, GoodCardComponent, GoodRowComponent, FormsModule],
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
  screenWidth: number = 0;
  isMenuCollapsed = this.appStateStore.isMenuCollapsed;
  isProductList = this.appStateStore.isProductList;
  searchSig = signal<string>('');
  searchSigToObserve = toSignal(
    toObservable(this.searchSig).pipe(
      debounceTime(300), // Wait for 300ms pause in events
      distinctUntilChanged()
    )
  );

  constructor() {
    this.onResize();
  }

  @HostListener('window:resize')
  onResize() {
    this.screenWidth = window.innerWidth;
  }

  filteredGoods = computed(() => {
    const searchValue = this.searchSigToObserve()?.toLowerCase() || '';
    return searchValue
      ? this.goods()?.filter((g) => g.name.toLowerCase().includes(searchValue))
      : this.goods();
  });

  ngOnInit(): void {}

  onCardClick(good: Good) {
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

  switchViewToCards(cardViewRequested: boolean) {
    this.appStateStore.updateProductsView(!cardViewRequested);
  }

  openAddProductModal() {
    // this.modalService.open(ModalAddProductComponent, { //TO DO
    //   animations: {
    //     modal: {
    //       enter: 'enter-scaling 0.3s ease-out',
    //       leave: 'fade-out 0.1s forwards',
    //     },
    //     overlay: {
    //       enter: 'fade-in 1s',
    //       leave: 'fade-out 0.3s forwards',
    //     },
    //   },
    //   size: {
    //     width: '60vw',
    //     height: '70vh',
    //   },
    // });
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
}
