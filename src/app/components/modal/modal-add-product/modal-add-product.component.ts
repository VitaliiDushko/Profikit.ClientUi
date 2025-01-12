import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../../services/links.service';
import { ModalService } from '../modal.service';
import { UserStore } from '../../../store/user.store';
import { IModal } from '../modal-data.interface';
import { ModalAddProductModel } from './modal-add-product.model';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { AppStateStore } from '../../../store/app-state.store';

@Component({
  selector: 'modal-add-product',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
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
  isLoading = false;
  private readonly userStore = inject(UserStore);
  private readonly appStateStore = inject(AppStateStore);
  selectedLanguage = this.appStateStore.selectedLanguage;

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
    this.isLoading = true;
    this.links = this.rawLinks.split('\n');
    this.linksService
      .addLinks({
        manualLinks: this.links,
        file: this.selectedFile,
        profileId: this.userStore.selectedProfileId()!,
      })
      .subscribe({
        next: (res) => {
          this.links = [];
          this.rawLinks = '';
          this.fileInput.nativeElement.value = '';
          this.selectedFile = undefined;
          console.log(res);
          this.isLoading = false;
          this.modalService.close();
        },
        error: (err) => {
          this.links = [];
          this.rawLinks = '';
          this.fileInput.nativeElement.value = '';
          this.selectedFile = undefined;
          console.log(err);
          this.isLoading = false;
          this.modalService.close();
        },
      });
  }

  scrapeAndParseLink() {
    this.isLoading = true;
    this.linksService
      .scrapeAndParseLink({
        ProfileId: this.userStore.selectedProfileId()!,
        Url: this.urlToScrape,
      })
      .subscribe({
        next: (res) => {
          console.log(res);
          this.isLoading = false;
          this.modalService.close();
        },
        error: (err) => {
          console.log(err);
          this.isLoading = false;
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

  closeModal() {
    this.modalService.close();
  }
}
