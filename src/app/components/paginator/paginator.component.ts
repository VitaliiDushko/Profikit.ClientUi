import { Component, computed, effect, inject } from '@angular/core';
import { GoodsStore } from '../../store/goods.store';
import { AppStateStore } from '../../store/app-state.store';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'paginator',
  standalone: true,
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss',
})
export class PaginatorComponent {
  private readonly appStateStore = inject(AppStateStore);
  private readonly productsStore = inject(GoodsStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  products = this.productsStore.entities;
  currentPage = this.appStateStore.productsCurrentPage;
  totalPages = this.appStateStore.productsTotalPages;
  itemsPerPage = this.appStateStore.productsItemsOnPage;
  possibleItemsOnPage = [12, 24, 48, 96];

  constructor() {
    effect(
      () => {
        const prods = this.products();
        const numberOfProducts = prods?.length || 0;
        const productTotalPages =
          numberOfProducts > 0
            ? Math.ceil(numberOfProducts / this.itemsPerPage() || 12)
            : 1;
        console.log('paginator constructor:', numberOfProducts > 0);
        this.appStateStore.updateProductPageState(
          undefined,
          productTotalPages,
          this.itemsPerPage() || 12
        );
      },
      { allowSignalWrites: true }
    );
  }

  onItemsOnPageSelected(target: any) {
    const itemsOnPage = +target.value;
    const productTotalPages = Math.ceil(this.products().length / itemsOnPage);
    console.log('onItemsOnPageSelected:');
    this.appStateStore.updateProductPageState(
      1,
      productTotalPages,
      itemsOnPage
    );
  }

  onPreviousPageClick() {
    let currentPage = this.currentPage();
    if (currentPage === 1) {
      return;
    }
    currentPage = currentPage - 1;
    this.appStateStore.updateProductPageState(currentPage);
    this.updateUrl();
  }

  onNextPageClick() {
    let currentPage = this.currentPage();
    if (currentPage === this.totalPages()) {
      return;
    }
    currentPage = currentPage + 1;
    this.appStateStore.updateProductPageState(currentPage);
    this.updateUrl();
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
    const pageNum = +pageNumber;
    if (!Number.isNaN(pageNum) && pageNum !== this.currentPage()) {
      this.appStateStore.updateProductPageState(pageNum);
      this.updateUrl();
    }
  }

  private updateUrl() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: this.currentPage() },
      queryParamsHandling: 'merge', // Preserve other query parameters
    });
  }
}
