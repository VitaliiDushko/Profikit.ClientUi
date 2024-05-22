import { Component, Input, OnInit } from '@angular/core';
import { CategoriesBrandsItemComponent } from '../categories-brands-item/categories-brands-item.component';
import { CategoriesBrandsItem } from '../categories-brands-item/categories-brands-Item.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'categories-brands-block',
  standalone: true,
  imports: [CategoriesBrandsItemComponent, CommonModule],
  templateUrl: './categories-brands-block.component.html',
  styleUrls: ['./categories-brands-block.component.scss'],
})
export class CategoriesBrandsBlockComponent implements OnInit {
  @Input() cbItems: CategoriesBrandsItem[] = [];

  constructor() {}

  ngOnInit() {}
}
