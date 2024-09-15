import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  WritableSignal,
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
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-competitors-products-list',
  standalone: true,
  imports: [
    CommonModule,
    DateCustomFormatPipe,
    DateDifferencePipe,
    GoodCardTallComponent,
    SlideSwitcherComponent,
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
export class CompetitorsProductsListComponent {
  private route = inject(ActivatedRoute);
  private readonly appStateStore = inject(AppStateStore);
  private store = inject(CompetitorsProductsStore);
  private pageService = inject(PageInfoService);
  private readonly userStore = inject(UserStore);
  private readonly modalService = inject(ModalService);
  private readonly router = inject(Router);

  isMenuCollapsed = this.appStateStore.isMenuCollapsed;
  errorIsHappened = this.store.errorIsHappened;
  copyInProgress = false;

  id: WritableSignal<string | null> = signal(null);
  showHideLabel: string = 'show card';
  products = this.store.entities;

  constructor(private cdr: ChangeDetectorRef) {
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
    effect(() => {
      if (this.store.errorIsHappened()) {
        this.router.navigate(['/products/all']);
      }
    });
  }

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.id.set(params.get('id'));
    });
  }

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
