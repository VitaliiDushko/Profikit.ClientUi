import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../modal.service';
import { IModal } from '../modal-data.interface';
import {
  CustomerType,
  ModalCustomerTypeModel,
  ModalCustomerTypeResult,
} from './modal-cutomer-type.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'modal-cutomer-type',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './modal-cutomer-type.component.html',
  styleUrls: ['./modal-cutomer-type.component.scss'],
})
export class ModalCutomerTypeComponent
  implements IModal<ModalCustomerTypeModel, ModalCustomerTypeResult>
{
  customerTypes = CustomerType;
  customerType: CustomerType = CustomerType.Wholesaler;

  constructor(private modalService: ModalService) {}

  onSelectionChange(type: CustomerType) {
    this.customerType = type;
  }

  setData(data: ModalCustomerTypeModel): void {}

  getData(): ModalCustomerTypeResult {
    return { customerType: this.customerType };
  }

  ok() {
    this.modalService.close();
  }
}
