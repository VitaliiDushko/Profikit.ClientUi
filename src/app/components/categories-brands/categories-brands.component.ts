import { Component } from '@angular/core';
import { CategoriesBrandsBlockComponent } from '../categories-brands-block/categories-brands-block.component';

@Component({
  selector: 'categories-brands',
  standalone: true,
  imports: [CategoriesBrandsBlockComponent],
  templateUrl: './categories-brands.component.html',
  styleUrl: './categories-brands.component.scss'
})
export class CategoriesBrandsComponent {

}
