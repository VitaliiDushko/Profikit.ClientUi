import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../services/links.service';
import { ModalService } from '../modal/modal.service';
import { UserStore } from '../../store/user.store';
import { IModal } from '../modal/modal-data.interface';
import { ModalConfirmModel } from './modal-confirm.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'modal-confirm',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './modal-confirm.component.html',
  styleUrls: ['./modal-confirm.component.scss'],
})
export class ModalConfirm implements IModal<ModalConfirmModel, boolean> {
  title = '';
  message = '';
  confirmed = false;
  constructor(private modalService: ModalService) {}

  setData(data: ModalConfirmModel): void {
    this.title = data.title.toUpperCase();
    this.message = data.message;
  }

  getData(): boolean {
    return this.confirmed;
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
