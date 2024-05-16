import { Component, Input, OnInit } from '@angular/core';
import { CategoriesBrandsItem } from './categories-brands-Item.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'categories-brands-item',
  standalone: true,
  imports:[ CommonModule ],
  templateUrl: './categories-brands-item.component.html',
  styleUrls: ['./categories-brands-item.component.scss']
})
export class CategoriesBrandsItemComponent implements OnInit {

  @Input() cbItem: CategoriesBrandsItem | undefined = undefined;

  constructor() { }

  ngOnInit() {
  }

}
