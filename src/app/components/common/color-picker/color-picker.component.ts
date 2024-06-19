import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'color-picker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './color-picker.component.html',
  styleUrl: './color-picker.component.scss',
})
export class ColorPickerComponent implements OnInit {
  @Output() colorSelected = new EventEmitter<string>();
  @Input() colors = [
    '#f2b50f',
    '#e0817e',
    '#a8c261',
    '#72cc7c',
    '#71c4c7',
    '#978ef5',
    '#d07ee0',
    '#e07eb2',
    '#c7ad71',
    '#a37c7c',
    '#d9d9d9',
  ];
  @Input() selectedColor: string = this.colors[0];

  ngOnInit() {
    if (!this.colors.includes(this.selectedColor)) {
      this.colors.push(this.selectedColor);
    }
    this.colorSelected.emit(this.selectedColor);
  }

  isOpen = false;

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  selectColor(color: any) {
    this.selectedColor = color;
    this.isOpen = false;
    this.colorSelected.emit(color);
  }
}
