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
  selector: 'dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
})
export class DropdownComponent implements OnInit {
  @Input() set isOpen(value: boolean) {
    console.log('set isOpen:', value);
    this._isOpen = value;
  }
  get isOpen(): boolean {
    return this._isOpen;
  }
  private _isOpen = false;

  @Output() itemSelected = new EventEmitter<{ id: string; value: string }>();
  @Input() items: Array<{ id: string; value: string }> = [];
  @Input() isMenuCollapsed = false;
  @Input() selectedItem: { id: string; value: string } =
    this.items.length > 0 ? this.items[0] : { id: '', value: '' };
  get heightForOptions() {
    const height = this.items.length * 41 + 46 + 'px';
    return height;
  }

  constructor(private eRef: ElementRef) {}

  @HostListener('document:click', ['$event'])
  clickout(event: any) {
    if (
      !this.eRef.nativeElement.contains(event.target) &&
      event.target.className !== 'profile-icon' &&
      event.target.className !== 'menu-name profile-menu-name' &&
      event.target.className !== 'menu-anchor profile-menu-anchor'
    ) {
      debugger;
      this.closeDropdown();
    }
  }

  ngOnInit() {}

  toggleDropdown() {
    // console.log('toggleDropdown before:', this.isOpen);
    // this.isOpen = !this.isOpen;
    // console.log('toggleDropdown after:', this.isOpen);
  }

  selectItem(item: { id: string; value: string }) {
    console.log('selectItem:');
    this.selectedItem = item;
    this.isOpen = false;
    this.itemSelected.emit(this.selectedItem);
  }

  closeDropdown() {
    console.log('closeDropdown:');
    this.isOpen = false;
  }
}
