import { Component, Signal, effect, inject } from '@angular/core';
import { CategoriesBrandsBlockComponent } from '../categories-brands-block/categories-brands-block.component';
import { UserStore } from '../../store/user.store';
import { BrandsStore } from '../../store/brands.store';
import { CategoryStore } from '../../store/categories.store';
import { CategoriesBrandsItem } from '../categories-brands-item/categories-brands-Item.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'categories-brands',
  standalone: true,
  imports: [CommonModule, CategoriesBrandsBlockComponent],
  templateUrl: './categories-brands.component.html',
  styleUrl: './categories-brands.component.scss',
})
export class CategoriesBrandsComponent {
  private userStore = inject(UserStore);
  private brandStore = inject(BrandsStore);
  private categoriesStore = inject(CategoryStore);
  categories = this.categoriesStore.entities as Signal<CategoriesBrandsItem[]>;
  brands = this.brandStore.entities as Signal<CategoriesBrandsItem[]>;
  isCategories = true;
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
  switchTab() {
    this.isCategories = !this.isCategories;
  }
}
