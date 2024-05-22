import { Component, OnInit } from '@angular/core';
import { CategoriesBrandsItemComponent } from '../categories-brands-item/categories-brands-item.component';
import { CategoriesBrandsItem } from '../categories-brands-item/categories-brands-Item.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'categories-brands-block',
  standalone: true,
  imports: [CategoriesBrandsItemComponent, CommonModule],
  templateUrl: './categories-brands-block.component.html',
  styleUrls: ['./categories-brands-block.component.scss']
})
export class CategoriesBrandsBlockComponent implements OnInit {

  cbItems: CategoriesBrandsItem[] = [];

  constructor() {
    for (let i = 1; i <= 10; i++) {
      this.cbItems.push({
        id: i.toString(),
        name: `Item ${i}`,
        linkToImage: `assets/images/iphone.jpg`
      });
    }
  }

  ngOnInit() {
  }

}
