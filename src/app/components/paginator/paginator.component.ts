import { Component, computed, effect, inject } from '@angular/core';
import { GoodsStore } from '../../store/goods.store';
import { AppStateStore } from '../../store/app-state.store';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'paginator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.scss',
})
export class PaginatorComponent {
  private readonly appStateStore = inject(AppStateStore);
  private readonly productsStore = inject(GoodsStore);
  products = this.productsStore.entities;
  currentPage = this.appStateStore.productsCurrentPage;
  totalPages = this.appStateStore.productsTotalPages;
  itemsPerPage = this.appStateStore.productsItemsOnPage;
  possibleItemsOnPage = [10, 20, 50, 100];

  constructor() {
    effect(
      () => {
        if (this.products().length) {
          const productTotalPages = Math.ceil(
            this.products().length / this.itemsPerPage() || 10
          );
          this.appStateStore.updateProductPageState(
            undefined,
            productTotalPages,
            this.itemsPerPage() || 10
          );
        }
      },
      { allowSignalWrites: true }
    );
  }

  onItemsOnPageSelected(target: any) {
    const itemsOnPage = +target.value;
    const productTotalPages = Math.ceil(this.products().length / itemsOnPage);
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
  }

  onNextPageClick() {
    let currentPage = this.currentPage();
    if (currentPage === this.totalPages()) {
      return;
    }
    currentPage = currentPage + 1;
    this.appStateStore.updateProductPageState(currentPage);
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
    }
  }
}
