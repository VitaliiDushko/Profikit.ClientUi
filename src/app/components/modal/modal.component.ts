import {
  Component,
  ElementRef,
  ViewChild,
  HostListener,
  ViewContainerRef,
  Type,
  OnInit,
  ComponentRef,
  Renderer2,
} from '@angular/core';
import { ModalOptions } from './modal-options';
import { IModal } from './modal-data.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  imports: [CommonModule],
  standalone: true,
})
export class ModalComponent implements OnInit {
  @ViewChild('modal') modal!: ElementRef<HTMLDivElement>;
  @ViewChild('contentPlaceholder', { read: ViewContainerRef })
  contentPlaceholder!: ViewContainerRef;
  @ViewChild('overlay') overlay!: ElementRef<HTMLDivElement>;
  childModal!: ComponentRef<any> | undefined;
  options: ModalOptions | undefined;
  initialBodyMinHeight: string | undefined;
  processResult: ((data: any) => void) | undefined = undefined;
  isOpen = false;

  constructor(private renderer: Renderer2, private element: ElementRef) {}

  ngOnInit() {
    this.element.nativeElement.addEventListener('click', (el: any) => {
      if (
        !this.options?.noCloseOnBackgroundClick &&
        el.target.className === 'modal'
      ) {
        this.close();
      }
    });
  }

  setContent<C>(
    component: Type<C>,
    options?: ModalOptions,
    data?: any,
    processResult?: (data: any) => void
  ) {
    this.options = options;
    this.processResult = processResult;
    this.insertDialogComponentAndSetup(component, data);
    this.addOptions();
    this.isOpen = true;

    this.renderer.addClass(document.body, 'no-scroll');
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.close();
  }

  insertDialogComponentAndSetup<C>(component: Type<C>, data?: any) {
    this.childModal = this.contentPlaceholder.createComponent(component);
    if (data && (this.childModal.instance as any).setData) {
      (this.childModal.instance as IModal<any, any>).setData(data);
    }
  }

  addOptions() {
    const modalWrapper = this.modal.nativeElement.children[0] as HTMLDivElement;
    this.modal.nativeElement.style.minWidth =
      this.options?.size?.minWidth || this.modal.nativeElement.style.minWidth;
    modalWrapper.style.minWidth = this.modal.nativeElement.style.minWidth;
    this.modal.nativeElement.style.width =
      this.options?.size?.width || this.modal.nativeElement.style.width;
    modalWrapper.style.width = this.modal.nativeElement.style.width;
    this.modal.nativeElement.style.maxWidth =
      this.options?.size?.maxWidth || this.modal.nativeElement.style.maxWidth;
    modalWrapper.style.maxWidth = this.modal.nativeElement.style.maxWidth;
    this.modal.nativeElement.style.minHeight =
      this.options?.size?.minHeight || this.modal.nativeElement.style.minHeight;
    modalWrapper.style.minHeight = this.modal.nativeElement.style.minHeight;
    this.modal.nativeElement.style.height =
      this.options?.size?.height || this.modal.nativeElement.style.height;
    modalWrapper.style.height = this.modal.nativeElement.style.height;
    this.modal.nativeElement.style.maxHeight =
      this.options?.size?.maxHeight || this.modal.nativeElement.style.maxHeight;
    modalWrapper.style.maxHeight = this.modal.nativeElement.style.maxHeight;
    this.setBodySize(true);
  }

  onModalOverlayClick() {
    if (!this.options?.noCloseOnBackgroundClick) {
      this.close();
    }
  }

  close() {
    if (this.processResult) {
      this.processResult(
        (this.childModal?.instance as IModal<any, any>).getData()
      );
    }
    this.contentPlaceholder.clear();
    this.childModal = undefined;
    this.setBodySize();
    this.options = undefined;
    this.processResult = undefined;
    this.isOpen = false;
    this.renderer.removeClass(document.body, 'no-scroll');
  }

  private setBodySize(isOpening: boolean = false) {
    if (isOpening && this.options?.bodySize?.minHeight) {
      this.initialBodyMinHeight = document.body.style.minHeight || '';
      this.renderer.setStyle(
        document.body,
        'min-height',
        this.options.bodySize.minHeight
      );
    } else if (this.options?.bodySize?.minHeight) {
      this.renderer.setStyle(
        document.body,
        'min-height',
        this.initialBodyMinHeight
      );
    }
  }
}
