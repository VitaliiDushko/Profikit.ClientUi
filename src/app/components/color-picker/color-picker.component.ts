import { CommonModule } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';

@Component({
  selector: 'color-picker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './color-picker.component.html',
  styleUrl: './color-picker.component.scss',
})
export class ColorPickerComponent implements OnInit {
  @Output() colorSelected = new EventEmitter<string>();
  colors = [
    { name: 'Red', hex: '#FF0000' },
    { name: 'Green', hex: '#00FF00' },
    { name: 'Blue', hex: '#0000FF' },
    // Add more colors as needed
  ];

  ngOnInit() {
    this.colorSelected.emit(this.selectedColor.hex);
  }

  selectedColor = this.colors[0];
  isOpen = false;

  toggleDropdown() {
    this.isOpen = !this.isOpen;
  }

  selectColor(color: any) {
    this.selectedColor = color;
    this.isOpen = false;
    this.colorSelected.emit(color.hex);
  }
}
