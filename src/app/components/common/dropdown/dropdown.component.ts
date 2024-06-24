import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
})
export class DropdownComponent implements OnInit {
  @Output() itemSelected = new EventEmitter<{ id: string; value: string }>();
  @Input() items: Array<{ id: string; value: string }> = [];
  @Input() isOpen = false;
  @Input() selectedItem: { id: string; value: string } =
    this.items.length > 0 ? this.items[0] : { id: '', value: '' };
  get heightForOptions() {
    const height = this.items.length * 41 + 46 + 'px';
    return height;
  }

  ngOnInit() {
    this.itemSelected.emit(this.selectedItem);
  }

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  selectItem(item: { id: string; value: string }) {
    this.selectedItem = item;
    this.isOpen = false;
    this.itemSelected.emit(this.selectedItem);
  }
}
