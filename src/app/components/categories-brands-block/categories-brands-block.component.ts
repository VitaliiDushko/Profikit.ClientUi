import { Component, Input, OnInit, inject } from '@angular/core';
import { CategoriesBrandsItemComponent } from '../categories-brands-item/categories-brands-item.component';
import { CategoriesBrandsItem } from '../categories-brands-item/categories-brands-Item.model';
import { CommonModule } from '@angular/common';
import { ModalService } from '../modal/modal.service';
import { ModalAddCategoryModel } from '../modal-add-category/modal-add-category.model';
import { ModalAddCategory } from '../modal-add-category/modal-add-category.component';

@Component({
  selector: 'categories-brands-block',
  standalone: true,
  imports: [CategoriesBrandsItemComponent, CommonModule],
  templateUrl: './categories-brands-block.component.html',
  styleUrls: ['./categories-brands-block.component.scss'],
})
export class CategoriesBrandsBlockComponent implements OnInit {
  @Input() cbItems: CategoriesBrandsItem[] = [];

  private readonly modalService = inject(ModalService);

  openAddCategoryModal() {
    this.modalService.open(
      ModalAddCategory,
      {
        noCloseOnBackgroundClick: false,
      },
      { title: '', message: '' } as ModalAddCategoryModel,
      (data: any) => {}
    );
  }

  ngOnInit() {}
}
