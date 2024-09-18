import { Component, Signal, effect, inject } from '@angular/core';
import { CategoriesBrandsBlockComponent } from '../categories-brands-block/categories-brands-block.component';
import { UserStore } from '../../store/user.store';
import { BrandsStore } from '../../store/brands.store';
import { CategoryStore } from '../../store/categories.store';
import { CategoriesBrandsItem } from '../categories-brands-item/categories-brands-Item.model';
import { CommonModule } from '@angular/common';
import { SpinnerComponent } from '../spinner/spinner.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'categories-brands',
  standalone: true,
  imports: [
    CommonModule,
    CategoriesBrandsBlockComponent,
    SpinnerComponent,
    TranslateModule,
  ],
  templateUrl: './categories-brands.component.html',
  styleUrl: './categories-brands.component.scss',
})
export class CategoriesBrandsComponent {
  isCategories = true;
  switchTab() {
    this.isCategories = !this.isCategories;
  }
  private brandStore = inject(BrandsStore);
  private categoriesStore = inject(CategoryStore);
  get isLoading(): Signal<boolean> {
    return this.isCategories
      ? this.categoriesStore.isLoading
      : this.brandStore.isLoading;
  }

  ngOnInit() {}
}
