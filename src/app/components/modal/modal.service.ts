import { Injectable, Renderer2, Type } from '@angular/core';
import { ModalComponent } from './modal.component';
import { ModalOptions } from './modal-options';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  parentModalComponent!: ModalComponent;

  constructor() {}

  setParentModalComponent(parentModalComponent: ModalComponent) {
    this.parentModalComponent = parentModalComponent;
  }

  open<C>(
    component: Type<C>,
    options?: ModalOptions,
    data?: any,
    processResult?: (data: any) => void
  ) {
    this.parentModalComponent?.setContent(
      component,
      options,
      data,
      processResult
    );
  }

  close() {
    this.parentModalComponent?.close();
  }
}
