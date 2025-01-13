import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
  ViewChild,
  WritableSignal,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DateCustomFormatPipe } from '../../directives/date-custom-format.pipe';
import { DateDifferencePipe } from '../../directives/date-difference.directive';
import { GoodCardTallComponent } from '../good-card-tall/good-card-tall.component';
import { SlideSwitcherComponent } from '../slide-switcher/slide-switcher.component';
import { dumbParent } from '../../shared/animation.function';
import { CompetitorsProductsStore } from '../../store/competitors-products.store';
import { PageInfoService } from '../../services/page-info.service';
import { ModalService } from '../modal/modal.service';
import { ModalAddCompLinksComponent } from '../modal/modal-add-comp-links/modal-add-comp-links.component';
import { ModalAddCompLinksModel } from '../modal/modal-add-comp-links/modal-add-comp-links.model';
import { AppStateStore } from '../../store/app-state.store';
import {
  animate,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { UserStore } from '../../store/user.store';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import {
  getCurrencyByLanguage,
  getLocaleByLanguage,
} from '../../services/helper.functions';
import { ContextMenuComponent } from '../common/context-menu/context-menu.component';
import { ModalConfirm } from '../modal/modal-confirm/modal-confirm.component';
import { ModalConfirmModel } from '../modal/modal-confirm/modal-confirm.model';
import { ModalAutoSearchComponent } from '../modal/modal-auto-search/modal-auto-search.component';
import { ModalAutoSearchModel } from '../modal/modal-auto-search/modal-auto-search.model';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  selector: 'app-competitors-products-list',
  standalone: true,
  imports: [
    CommonModule,
    DateCustomFormatPipe,
    DateDifferencePipe,
    GoodCardTallComponent,
    SlideSwitcherComponent,
    ContextMenuComponent,
    TranslateModule,
  ],
  templateUrl: './competitors-products-list.component.html',
  styleUrl: './competitors-products-list.component.scss',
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
export class CompetitorsProductsListComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private readonly appStateStore = inject(AppStateStore);
  private store = inject(CompetitorsProductsStore);
  private pageService = inject(PageInfoService);
  private readonly userStore = inject(UserStore);
  private readonly modalService = inject(ModalService);
  private readonly router = inject(Router);
  private readonly translator = inject(TranslateService);
  selectedLanguage = this.appStateStore.selectedLanguage;
  filter = this.appStateStore.competitorsProductFilter;
  currencyCode = computed(() => getCurrencyByLanguage(this.selectedLanguage()));
  locale = computed(() => getLocaleByLanguage(this.selectedLanguage()));
  isMenuCollapsed = this.appStateStore.isMenuCollapsed;
  errorIsHappened = this.store.errorIsHappened;
  copyInProgress = false;

  @ViewChild('contextMenu', { static: true })
  contextMenu!: ContextMenuComponent;
  menuOpenedForThisId = '';
  isMenuOpenedForOwnProduct = false;
  id: WritableSignal<string | null> = signal(null);
  showHideLabel: string = 'show card';
  products = this.store.entities;
  menuItems: any[] = [];
  isMobile = false;
  filteredProducts = computed(() => {
    const f = this.filter();
    console.log('FILTER COMPETITORS_PRODUCTS', f);
    let products = this.products()?.filter((p) => p?.currentPrice > 0);
    if (products?.length > 0) {
      // Assuming `products` is your array of `CompetitorsProduct`
      products = products.map((product) => ({ ...product })); // Clone the products

      // Sort the products by position (to ensure sequential adjustment)
      products.sort((a, b) => a.position - b.position);

      // Start at position 1 and reassign positions without gaps
      let currentPosition = 1;
      products.forEach((product) => {
        product.position = currentPosition++;
      });
    }
    if (f) {
      return products?.filter((g) => {
        console.log(
          'FILTERING COMPETITORS_PRODUCTS DETAils',
          g.competitorName.toLowerCase()
        );
        return g.competitorName.toLowerCase().includes(f);
      });
    }
    return products;
  });

  constructor(
    private cdr: ChangeDetectorRef,
    private breakpointObserver: BreakpointObserver
  ) {
    effect(() => {
      const productId = this.id();
      if (productId && this.userStore.selectedProfileId()) {
        this.store.load(productId);
      }
    });
    effect(
      () => {
        if (this.store.entities()?.length > 0) {
          this.pageService.updateSubtitle(this.store.entities()[0].name);
        }
      },
      { allowSignalWrites: true }
    );
    effect(
      () => {
        if (this.store.errorIsHappened() || this.store.noProduct()) {
          this.store.cleanupStore();
          this.router.navigate(['/products/all']);
        }
      },
      { allowSignalWrites: true }
    );
  }

  ngOnInit() {
    this.breakpointObserver
      .observe([Breakpoints.Handset, '(max-width: 1215px)']) // Add a custom breakpoint
      .subscribe((result) => {
        console.log('Breakpoints', result.breakpoints);
        const breakpoints = result.breakpoints;
        const oldValue = this.isMobile;
        this.isMobile = breakpoints['(max-width: 1215px)'];
        if (oldValue !== this.isMobile) {
          this.cdr.detectChanges();
        }
        console.log('isMobile', this.isMobile);
        console.log('breakpoints', breakpoints['(max-width: 1215px)']);
      });
    this.route.paramMap.subscribe((params) => {
      this.id.set(params.get('id'));
    });

    this.translator.get(['CONTEXT_MENU.DELETE']).subscribe((translations) => {
      this.menuItems = [
        {
          label: translations['CONTEXT_MENU.DELETE'],
          icon: 'assets/icons/red_trash_can_icon.svg',
          action: () => this.deleteProduct(),
        },
      ];
    });
  }

  openAutoSearchModal() {
    this.modalService.open(
      ModalAutoSearchComponent,
      {
        noCloseOnBackgroundClick: true,
        tallMode: true,
      },
      {
        productIds: [this.id()],
      } as ModalAutoSearchModel,
      () => {
        console.log('Auto search modal closed');
      }
    );
  }

  ngOnDestroy() {
    this.store.cleanupStore();
  }

  deleteProduct() {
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
        message: this.isMenuOpenedForOwnProduct
          ? this.translator.instant(
              'PAGES.COMPETITORS_PRODUCTS.MODAL_REMOVE.MESSAGE_FOR_OWN_1'
            )
          : this.translator
              .instant(
                'PAGES.COMPETITORS_PRODUCTS.MODAL_REMOVE.MESSAGE_FOR_COMPETITOR'
              )
              .replace(
                '<value>',
                this.products().find((p) => p.id === this.menuOpenedForThisId)
                  ?.competitorName || ''
              ),
        additionalMessage: this.isMenuOpenedForOwnProduct
          ? this.translator.instant(
              'PAGES.COMPETITORS_PRODUCTS.MODAL_REMOVE.MESSAGE_FOR_OWN_2'
            )
          : undefined,
      } as ModalConfirmModel,
      ({ confirmed, data }) => {
        if (confirmed) {
          if (this.isMenuOpenedForOwnProduct) {
            this.store.removeOwnProduct();
          } else {
            this.store.removeProductLink(this.menuOpenedForThisId);
          }
        }
        this.isMenuOpenedForOwnProduct = false;
        this.menuOpenedForThisId = '';
      }
    );
  }

  productRemovalConfirmed() {}

  openContextMenuForOwnProduct($event: any) {
    this.isMenuOpenedForOwnProduct = true;
    this.contextMenu.open($event);
  }

  openContextMenu($event: any, id: string | undefined, isOwnProduct: boolean) {
    if (isOwnProduct) {
      this.isMenuOpenedForOwnProduct = true;
    } else {
      this.menuOpenedForThisId = id || '';
    }
    this.contextMenu.open($event);
  }

  onCloseContextMenu() {}

  backToProducts() {
    this.router.navigate(['/products/all'], {
      queryParams: { page: this.appStateStore.productsCurrentPage() },
    });
  }

  sortData(column: string) {
    if (column === 'position') {
      // implement sorting logic for position
    } else if (column === 'competitor') {
      // implement sorting logic for competitor
    }
    // ... implement for other columns as needed
  }

  performAction(item: any) {
    // Logic to perform action when action buttons are clicked
  }

  openAddCompLinksModal() {
    this.modalService.open(
      ModalAddCompLinksComponent,
      {
        noCloseOnBackgroundClick: true,
      },
      { productId: this.id() } as ModalAddCompLinksModel,
      (data: any) => {}
    );
  }

  async copyToClipboard(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.id()!);
      this.copyInProgress = true;
      this.cdr.detectChanges();
      setTimeout(() => {
        this.copyInProgress = false;
        this.cdr.detectChanges();
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  }
}

/**
 * Commented out
 */
//  private bindingService = inject(ComponentsBindingService);
// isCardVisible: boolean = false; to hide card
// animations: [dumbParent()], //for animation
// to hide card this.bindingService.sliderEvent$.subscribe(isVisible => {
//   this.isCardVisible = isVisible;
//   if (this.isCardVisible) {
//     this.showHideLabel = "hide card";
//   } else {
//     this.showHideLabel = "show card";
//   }
// });
