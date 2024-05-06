import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../services/links.service';
import { ModalService } from '../modal/modal.service';
import { UserStore } from '../../store/user.store';
import { IModal } from '../modal/modal-data.interface';
import { ModalAddCompLinksModel } from './modal-add-comp-links.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'modal-add-comp-links',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './modal-add-comp-links.component.html',
  styleUrls: ['./modal-add-comp-links.component.scss'],
})
export class ModalAddCompLinksComponent
  implements IModal<ModalAddCompLinksModel, void>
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

  setData(data: ModalAddCompLinksModel): void {}
  getData(): void {}

  parseLinks() {
    this.links = this.rawLinks.split('\n');
    this.modalService.close();
    // this.linksService
    //   .addLinks({
    //     manualLinks: this.links,
    //     file: this.selectedFile,
    //     profileId: Object.keys(this.userStore.profiles()!)[0],
    //   })
    //   .subscribe({
    //     next: (res) => {
    //       this.links = [];
    //       this.rawLinks = '';
    //       this.fileInput.nativeElement.value = '';
    //       this.selectedFile = undefined;
    //       console.log(res);
    //       this.modalService.close();
    //     },
    //     error: (err) => {
    //       this.links = [];
    //       this.rawLinks = '';
    //       this.fileInput.nativeElement.value = '';
    //       this.selectedFile = undefined;
    //       console.log(err);
    //       this.modalService.close();
    //     },
    //   });
  }
}
