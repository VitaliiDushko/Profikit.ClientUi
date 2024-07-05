import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { ContextMenuComponent } from '../common/context-menu/context-menu.component';
import { FormsModule } from '@angular/forms';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'my-stores',
  standalone: true,
  imports: [CommonModule, ContextMenuComponent, FormsModule],
  templateUrl: './my-stores.component.html',
  styleUrls: ['./my-stores.component.scss'],
})
export class MyStoresComponent implements OnInit {
  menuOpenedForThisId = '';
  searchSig = signal<string>('');
  searchSigToObserve = toSignal(
    toObservable(this.searchSig).pipe(debounceTime(300), distinctUntilChanged())
  );

  constructor() {}

  ngOnInit() {}

  competitors = [
    {
      name: 'rozetka.com',
      link: 'https://rozetka.com',
      higherPrice: 248,
      lowerPrice: 248,
      lastCheck: new Date('2023-06-11T22:00:00'),
      alerts: true,
    },
    {
      name: 'rozetka.com',
      link: 'https://rozetka.com',
      higherPrice: 248,
      lowerPrice: 248,
      lastCheck: new Date('2023-06-11T22:00:00'),
      alerts: false,
    },
  ];

  previousHigherPrice = 240; // Example previous price
  previousLowerPrice = 250; // Example previous price

  menuItems = [
    {
      label: 'Manage',
      icon: 'assets/icons/cogwheel_icon.svg',
      action: () => this.manage(),
    },
    {
      label: 'Delete',
      icon: 'assets/icons/red_trash_can_icon.svg',
      action: () => this.delete(),
    },
  ];

  manage() {
    console.log('Manage clicked for ');
  }

  delete() {
    console.log('Delete clicked');
    // Add your delete logic here
  }

  openManageStoresModal() {
    console.log('Manage stores modal opened');
  }

  onCloseContextMenu() {
    console.log('onCloseContextMentu');
    this.menuOpenedForThisId = '';
  }
}
