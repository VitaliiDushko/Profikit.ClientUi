import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  TemplateRef,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { Overlay, OverlayRef } from '@angular/cdk/overlay';
import { TemplatePortal } from '@angular/cdk/portal';

@Component({
  selector: 'context-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './context-menu.component.html',
  styleUrl: './context-menu.component.scss',
})
export class ContextMenuComponent {
  @Input() menuItems: { label: string; icon: string; action: () => void }[] =
    [];
  @ViewChild('contextMenuTemplate', { static: true })
  contextMenuTemplate!: TemplateRef<any>;
  @Output() onClose = new EventEmitter<void>();
  private overlayRef!: OverlayRef;
  private isMenuOpen = false;

  constructor(
    private overlay: Overlay,
    private viewContainerRef: ViewContainerRef
  ) {}

  ngAfterViewInit() {
    console.log('Template initialized:', this.contextMenuTemplate);
    console.log('ViewContainerRef:', this.viewContainerRef);
  }

  @HostListener('document:click', ['$event'])
  closeOnClick(event: Event) {
    if (
      this.overlayRef &&
      this.isMenuOpen &&
      !this.overlayRef.overlayElement.contains(event.target as HTMLElement)
    ) {
      this.close();
    }
  }

  open(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    console.log('Open method called at', event.clientX, event.clientY);

    const positionStrategy = this.overlay
      .position()
      .flexibleConnectedTo({ x: event.clientX - 100, y: event.clientY })
      .withPositions([
        {
          originX: 'start',
          originY: 'top',
          overlayX: 'start',
          overlayY: 'top',
        },
      ]);

    this.overlayRef = this.overlay.create({
      positionStrategy,
      hasBackdrop: true,
      backdropClass: 'cdk-overlay-transparent-backdrop',
    });

    console.log('Overlay created', this.overlayRef);

    const templatePortal = new TemplatePortal(
      this.contextMenuTemplate,
      this.viewContainerRef
    );
    console.log('Template portal created', templatePortal);

    this.overlayRef.attach(templatePortal);
    console.log(
      'Template portal attached',
      this.overlayRef.overlayElement.innerHTML
    );

    this.overlayRef.backdropClick().subscribe(() => {
      this.close();
      console.log('Backdrop clicked, overlay disposed');
    });
    setTimeout(() => (this.isMenuOpen = true));
  }

  close() {
    this.overlayRef.dispose();
    this.isMenuOpen = false;
  }

  executeAction(action: () => void) {
    action();
    this.close();
    this.onClose.emit();
  }
}
