import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../services/links.service';
import { ModalService } from '../modal/modal.service';

@Component({
  selector: 'modal-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './modal-add-product.component.html',
  styleUrls: ['./modal-add-product.component.scss'],
})
export class ModalAddProductComponent {
  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef;
  isAutoMode: boolean = false;
  rawLinks: string = '';
  links: string[] = [];
  selectedFile: File | undefined = undefined;
  isFileDraggedOver: boolean = false;

  constructor(
    private modalService: ModalService,
    private linksService: LinksService
  ) {}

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
    debugger;
    this.selectedFile = event.target.files[0];
  }

  parseLinks() {
    debugger;
    this.links = this.rawLinks.split('\n');
    this.linksService
      .addLinks({
        manualLinks: this.links,
        file: this.selectedFile,
      })
      .subscribe({
        next: (res) => {
          debugger;
          this.links = [];
          this.rawLinks = '';
          this.fileInput.nativeElement.value = '';
          this.selectedFile = undefined;
          console.log(res);
          this.modalService.close();
        },
        error: (err) => {
          debugger;
          this.links = [];
          this.rawLinks = '';
          this.fileInput.nativeElement.value = '';
          this.selectedFile = undefined;
          console.log(err);
          this.modalService.close();
        },
      });
  }

  switchMode(isAuto: boolean) {
    this.isAutoMode = isAuto;
  }

  removeSelectedFile(fileInput: HTMLInputElement) {
    this.selectedFile = undefined;
    fileInput.value = '';
  }
}
