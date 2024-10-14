import { Component, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../modal.service';
import { IModal } from '../modal-data.interface';
import { ModalAutoSearchModel } from './modal-auto-search.model';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { SimpleDropdownComponent } from '../../common/simple-dropdown/simple-dropdown.component';

@Component({
  selector: 'modal-auto-search',
  standalone: true,
  imports: [
    CommonModule,
    SimpleDropdownComponent,
    FormsModule,
    RouterLink,
    TranslateModule,
  ],
  templateUrl: './modal-auto-search.component.html',
  styleUrls: ['./modal-auto-search.component.scss'],
})
export class ModalAutoSearchComponent
  implements IModal<ModalAutoSearchModel, boolean>
{
  private readonly urlPattern = /^(http:\/\/|https:\/\/)/i;

  get title(): string {
    return `MODAL_AUTO_SEARCH.TITLE`;
  }

  links: string[] = [];
  enteredLink: string = '';
  errorMessage = '';

  addOnlyIfInList: boolean = false;
  // get btnText(): string {
  //   return `MODAL_MANAGE_PROFILES.MODAL_ADD_EDIT_PROFILE.${
  //     !this.existingId ? 'BTN_ADD' : 'BTN_SAVE'
  //   }`;
  // }

  constructor(private modalService: ModalService) {
    // effect(
    //   () => {
    //   },
    //   { allowSignalWrites: true }
    // );
  }

  setData(data: ModalAutoSearchModel): void {}

  getData(): boolean {
    return true;
  }

  addLink() {
    if (!this.enteredLink) {
      this.errorMessage = 'MODAL_AUTO_SEARCH.ERRORS.EMPTY_LINK';
      return;
    }

    if (!this.urlPattern.test(this.enteredLink)) {
      this.errorMessage = 'MODAL_AUTO_SEARCH.ERRORS.INVALID_LINK';
      return;
    }

    this.links.push(this.enteredLink);
    this.enteredLink = '';
    this.errorMessage = ''; // Clear any previous error message
  }

  removeLink(link: string) {
    this.links = this.links.filter((l) => l !== link);
  }

  close() {
    this.modalService.close();
  }
}
