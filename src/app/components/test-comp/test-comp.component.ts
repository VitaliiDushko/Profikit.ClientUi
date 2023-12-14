import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'test-comp',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './test-comp.component.html',
  styleUrl: './test-comp.component.scss'
})
export class TestCompComponent {

}
