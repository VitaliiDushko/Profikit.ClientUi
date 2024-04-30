import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../services/links.service';
import { ModalService } from '../modal/modal.service';
import { UserStore } from '../../store/user.store';
import { IModal } from '../modal/modal-data.interface';
import { ModalAddProductModel } from './modal-add-product.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'modal-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './modal-add-product.component.html',
  styleUrls: ['./modal-add-product.component.scss'],
})
export class ModalAddProductComponent
  implements IModal<ModalAddProductModel, void>
{
  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef;
  isAutoMode: boolean = false;
  rawLinks: string = '';
  urlToScrape: string = '';
  links: string[] = [];
  selectedFile: File | undefined = undefined;
  isFileDraggedOver: boolean = false;
  private userStore = inject(UserStore);

  constructor(
    private modalService: ModalService,
    private linksService: LinksService
  ) {}

  setData(data: ModalAddProductModel): void {}
  getData(): void {}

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
    var ddd = this.userStore.profiles();
    this.linksService
      .addLinks({
        manualLinks: this.links,
        file: this.selectedFile,
        profileId: Object.keys(this.userStore.profiles()!)[0],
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

  scrapeAndParseLink() {
    this.linksService
      .scrapeAndParseLink({
        ProfileId: Object.keys(this.userStore.profiles()!)[0],
        Url: this.urlToScrape,
      })
      .subscribe({
        next: (res) => {
          console.log(res);
          this.modalService.close();
        },
        error: (err) => {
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
