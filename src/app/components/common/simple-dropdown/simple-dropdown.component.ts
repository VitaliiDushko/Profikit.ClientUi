import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
} from '@angular/core';

@Component({
  selector: 'simple-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './simple-dropdown.component.html',
  styleUrl: './simple-dropdown.component.scss',
})
export class SimpleDropdownComponent implements OnInit {
  @Input() isOpen = false;
  @Input() isError = false;
  @Input() height = '';
  @Input() width = '';
  @Input() label: string | undefined = undefined;
  @Input() placeholder: string | undefined = undefined;
  @Output() itemSelected = new EventEmitter<{ id: string; value: string }>();
  @Input() items: Array<{ id: string; value: string }> = [];
  @Input() isMenuCollapsed = false;
  @Input() selectedItem: { id: string; value: string } =
    this.items.length > 0 ? this.items[0] : { id: '', value: '' };

  @Output() closed = new EventEmitter<void>();

  constructor(private eRef: ElementRef) {}

  @HostListener('document:click', ['$event'])
  clickout(event: any) {
    if (
      !this.eRef.nativeElement.contains(event.target) &&
      event.target.className !== 'profile-icon' &&
      event.target.className !== 'menu-name profile-menu-name' &&
      event.target.className !== 'menu-anchor profile-menu-anchor'
    ) {
      this.closeDropdown();
    }
  }

  ngOnInit() {}

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  selectItem(item: { id: string; value: string }) {
    this.selectedItem = item;
    this.isOpen = false;
    this.itemSelected.emit(this.selectedItem);
    this.closed.emit();
  }

  closeDropdown() {
    this.isOpen = false;
    this.closed.emit();
  }
}
