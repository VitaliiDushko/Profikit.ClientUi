import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { CategoriesBrandsItem } from './categories-brands-Item.model';
import { CommonModule } from '@angular/common';
import { ContextMenuComponent } from '../common/context-menu/context-menu.component';

@Component({
  selector: 'categories-brands-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories-brands-item.component.html',
  styleUrls: ['./categories-brands-item.component.scss'],
})
export class CategoriesBrandsItemComponent implements OnInit {
  @Input() cbItem: CategoriesBrandsItem | undefined = undefined;
  @Output() openMenuForId = new EventEmitter<{
    event: any;
    id: string | undefined;
  }>();
  constructor() {}

  ngOnInit() {}

  openMenu($event: any) {
    this.openMenuForId.emit({
      event: $event,
      id: this.cbItem?.id,
    });
  }
}
