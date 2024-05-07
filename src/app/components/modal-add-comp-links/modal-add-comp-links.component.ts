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
  productId: string = '';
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

  setData(data: ModalAddCompLinksModel): void {
    this.productId = data.productId;
  }

  getData(): void {}

  parseLinks() {
    this.links = this.rawLinks.split('\n');
    this.linksService
      .addCompetitorLinks({
        links: this.links,
        profileId: Object.keys(this.userStore.profiles()!)[0],
        productId: this.productId,
      })
      .subscribe({
        next: (res) => {
          debugger;
          this.links = [];
          this.rawLinks = '';
          console.log(res);
          this.modalService.close();
        },
        error: (err) => {
          debugger;
          this.links = [];
          this.rawLinks = '';
          console.log(err);
          this.modalService.close();
        },
      });
  }
}
