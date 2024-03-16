import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'modal-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-add-product.component.html',
  styleUrls: ['./modal-add-product.component.scss'],
})
export class ModalAddProductComponent {
  isAutoMode: boolean = false;
  rawLinks: string = '';
  links: string[] = [];
  selectedFile: File | undefined = undefined;
  isFileDraggedOver: boolean = false;

  dragOver(event: DragEvent): void {
    event.stopPropagation();
    event.preventDefault();
    this.isFileDraggedOver = true;
  }

  dragLeave(event: DragEvent): void {
    event.stopPropagation();
    event.preventDefault();
    this.isFileDraggedOver = false;
  }

  onFileDrop(event: DragEvent): void {
    event.stopPropagation();
    event.preventDefault();
    this.isFileDraggedOver = false;

    this.selectedFile = event.dataTransfer?.files?.[0];
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
  }

  parseLinks() {
    this.links = this.rawLinks.split('\n');
    debugger;
    console.log(this.links);
  }

  switchMode(isAuto: boolean) {
    this.isAutoMode = isAuto;
  }
}
