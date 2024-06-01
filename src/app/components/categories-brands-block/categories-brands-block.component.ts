import {
  Component,
  Input,
  OnInit,
  Signal,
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
import { ModalAddCategoryOrBrandModel } from '../modal-add-category/modal-add-category.model';
import { ModalAddCategory } from '../modal-add-category/modal-add-category.component';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Subscription, debounceTime, distinctUntilChanged } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { UserStore } from '../../store/user.store';
import { BrandsStore } from '../../store/brands.store';
import { CategoryStore } from '../../store/categories.store';

@Component({
  selector: 'categories-brands-block',
  standalone: true,
  imports: [CategoriesBrandsItemComponent, CommonModule, FormsModule],
  templateUrl: './categories-brands-block.component.html',
  styleUrls: ['./categories-brands-block.component.scss'],
})
export class CategoriesBrandsBlockComponent implements OnInit {
  isForCategory = input.required<boolean>();
  private readonly modalService = inject(ModalService);
  private userStore = inject(UserStore);
  private brandStore = inject(BrandsStore);
  private categoriesStore = inject(CategoryStore);
  private categories = this.categoriesStore.entities as Signal<
    CategoriesBrandsItem[]
  >;
  private brands = this.brandStore.entities as Signal<CategoriesBrandsItem[]>;
  get btnName(): string {
    return this.isForCategory() ? 'Add category' : 'Add brand';
  }
  subscriptions: Subscription[] = [];
  searchSig = signal<string>('');
  searchSigToObserve = toSignal(
    toObservable(this.searchSig).pipe(debounceTime(300), distinctUntilChanged())
  );

  openAddCatOrBrandModal() {
    this.modalService.open(
      ModalAddCategory,
      {
        noCloseOnBackgroundClick: false,
      },
      { isForCategory: this.isForCategory() } as ModalAddCategoryOrBrandModel,
      (data: any) => {}
    );
  }

  cbItemsFiltered = computed(() => {
    debugger;
    const f = this.searchSigToObserve()?.toLowerCase();
    const cbItems = this.isForCategory() ? this.categories() : this.brands();
    if (f) {
      return cbItems?.filter((g) => g.name.toLowerCase().includes(f));
    }
    return cbItems;
  });

  constructor() {
    effect(() => {
      const profiles = this.userStore.profiles();
      if (profiles) {
        const profileIds = Object.keys(profiles);
        if (profileIds.length > 0) {
          this.brandStore.load(profileIds[0]);
          this.categoriesStore.load(profileIds[0]);
        }
      }
    });
  }

  ngOnInit() {}

  ngOnDestroy() {
    this.subscriptions.forEach((s) => s.unsubscribe());
  }
}
