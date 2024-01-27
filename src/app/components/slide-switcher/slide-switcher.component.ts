import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ComponentsBindingService } from '../../services/components-binding.service';

@Component({
  selector: 'slide-switcher',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './slide-switcher.component.html',
  styleUrl: './slide-switcher.component.scss'
})
export class SlideSwitcherComponent {
  
  isChecked: boolean = false;

  constructor(private bindingService: ComponentsBindingService) {
    
  }

  onChange() {
    this.bindingService.emitSliderEvent(this.isChecked);
  }

}
