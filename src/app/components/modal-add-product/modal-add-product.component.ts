import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'modal-add-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-add-product.component.html',
  styleUrls: ['./modal-add-product.component.scss'],
})
export class ModalAddProductComponent {
  isAutoMode: boolean = false;
  switchMode(isAuto: boolean) {
    this.isAutoMode = isAuto;
  }
}
