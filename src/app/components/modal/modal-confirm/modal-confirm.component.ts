import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../modal.service';
import { IModal } from '../modal-data.interface';
import { ModalConfirmModel } from './modal-confirm.model';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'modal-confirm',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
  templateUrl: './modal-confirm.component.html',
  styleUrls: ['./modal-confirm.component.scss'],
})
export class ModalConfirm
  implements IModal<ModalConfirmModel, { confirmed: boolean; data?: any }>
{
  title = '';
  message = '';
  additionalMessage: string | undefined = undefined;
  data: any = undefined;
  confirmed = false;
  constructor(private modalService: ModalService) {}

  setData(data: ModalConfirmModel): void {
    this.title = data.title.toUpperCase();
    this.message = data.message;
    this.data = data.data;
    this.additionalMessage = data.additionalMessage;
  }

  getData(): { confirmed: boolean; data?: any } {
    return { confirmed: this.confirmed, data: this.data };
  }

  remove() {
    this.confirmed = true;
    this.modalService.close();
  }

  cancel() {
    this.confirmed = false;
    this.modalService.close();
  }
}
