import {
  Component,
  Input,
  OnInit,
  Signal,
  TemplateRef,
  ViewChild,
  WritableSignal,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { CategoriesBrandsItemComponent } from '../categories-brands-item/categories-brands-item.component';
import { CategoriesBrandsItem } from '../categories-brands-item/categories-brands-Item.model';
import { CommonModule } from '@angular/common';
import { ModalService } from '../modal/modal.service';
import { ModalAddCategoryOrBrandModel } from '../modal/modal-add-edit-category/modal-add-edit-category.model';
import { ModalAddCategory } from '../modal/modal-add-edit-category/modal-add-edit-category.component';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Subscription, debounceTime, distinctUntilChanged } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { UserStore } from '../../store/user.store';
import { BrandsStore } from '../../store/brands.store';
import { CategoryStore } from '../../store/categories.store';
import { ContextMenuComponent } from '../common/context-menu/context-menu.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { TranslationService } from '../../services/translation.service';
import { AppStateStore } from '../../store/app-state.store';

@Component({
  selector: 'categories-brands-block',
  standalone: true,
  imports: [
    CategoriesBrandsItemComponent,
    CommonModule,
    ContextMenuComponent,
    FormsModule,
    TranslateModule,
  ],
  templateUrl: './categories-brands-block.component.html',
  styleUrls: ['./categories-brands-block.component.scss'],
})
export class CategoriesBrandsBlockComponent implements OnInit {
  @ViewChild('contextMenu', { static: true })
  contextMenu!: ContextMenuComponent;
  isForCategory = input.required<boolean>();
  menuOpenedForThisId = '';
  private readonly modalService = inject(ModalService);
  private userStore = inject(UserStore);
  private brandStore = inject(BrandsStore);
  private appStateStore = inject(AppStateStore);
  private categoriesStore = inject(CategoryStore);
  private readonly translator = inject(TranslateService);
  private filter = this.appStateStore.catBrandsFilter;
  private categories = this.categoriesStore.entities as Signal<
    CategoriesBrandsItem[]
  >;
  private brands = this.brandStore.entities as Signal<CategoriesBrandsItem[]>;
  get btnName(): string {
    return this.isForCategory()
      ? 'PAGES.CATEGORIES_BRANDS.ADD_CATEGORY'
      : 'PAGES.CATEGORIES_BRANDS.ADD_BRAND';
  }
  subscriptions: Subscription[] = [];
  menuItems: any[] = [];
  openAddCatOrBrandModal(id: string | undefined = undefined) {
    this.modalService.open(
      ModalAddCategory,
      {
        noCloseOnBackgroundClick: true,
        shortMode: true,
      },
      {
        isForCategory: this.isForCategory(),
        existingId: id,
      } as ModalAddCategoryOrBrandModel,
      (data: any) => {}
    );
  }

  openContextMenu($event: { event: any; id: string | undefined }) {
    this.menuOpenedForThisId = $event.id || '';
    this.contextMenu.open($event.event);
  }

  onCloseContextMenu() {
    console.log('onCloseContextMentu');
    this.menuOpenedForThisId = '';
  }

  cbItemsFiltered = computed(() => {
    const f = this.filter();
    console.log('FILTER CAT_BRANDS', f);
    const cbItems = this.isForCategory() ? this.categories() : this.brands();
    if (f) {
      return cbItems?.filter((g) => g.name.toLowerCase().includes(f));
    }
    return cbItems;
  });

  constructor() {
    this.brandStore.emptyStore();
    this.categoriesStore.emptyStore();
    effect(() => {
      if (this.userStore.selectedProfileId()) {
        this.brandStore.load();
        this.categoriesStore.load();
      }
    });
  }

  ngOnInit() {
    this.translator
      .get(['CONTEXT_MENU.MANAGE', 'CONTEXT_MENU.DELETE'])
      .subscribe((translations) => {
        this.menuItems = [
          {
            label: translations['CONTEXT_MENU.MANAGE'],
            icon: 'assets/icons/cogwheel_icon.svg',
            action: () => this.manage(),
          },
          {
            label: translations['CONTEXT_MENU.DELETE'],
            icon: 'assets/icons/red_trash_can_icon.svg',
            action: () => this.delete(),
          },
        ];
      });
  }

  ngOnDestroy() {
    this.subscriptions.forEach((s) => s.unsubscribe());
  }

  manage() {
    console.log('Manage clicked for ' + this.menuOpenedForThisId);
    this.openAddCatOrBrandModal(this.menuOpenedForThisId);
  }

  delete() {
    if (this.isForCategory()) {
      this.categoriesStore.removeCategory(this.menuOpenedForThisId);
    } else {
      this.brandStore.removeBrand(this.menuOpenedForThisId);
    }
    console.log('Delete clicked' + this.menuOpenedForThisId);
    // Add your delete logic here
  }
}
