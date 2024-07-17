import { CommonModule } from '@angular/common';
import {
  Component,
  effect,
  inject,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import { ContextMenuComponent } from '../common/context-menu/context-menu.component';
import { FormsModule } from '@angular/forms';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { StoresStore } from '../../store/stores.store';
import { UserStore } from '../../store/user.store';
import { DateCustomFormatPipe } from '../../directives/date-custom-format.pipe';
import { ModalService } from '../modal/modal.service';
import { ModalAddMyStoreComponent } from '../modal/modal-add-my-store/modal-add-my-store.component';
import { ModalAddMyStoreModel } from '../modal/modal-add-my-store/modal-add-my-store.model';

@Component({
  selector: 'my-stores',
  standalone: true,
  imports: [
    CommonModule,
    ContextMenuComponent,
    DateCustomFormatPipe,
    FormsModule,
  ],
  templateUrl: './my-stores.component.html',
  styleUrls: ['./my-stores.component.scss'],
})
export class MyStoresComponent implements OnInit {
  private readonly storesStore = inject(StoresStore);
  private readonly userStore = inject(UserStore);
  private readonly modalService = inject(ModalService);
  @ViewChild('contextMenu', { static: true })
  contextMenu!: ContextMenuComponent;
  stores = this.storesStore.entities;
  menuOpenedForThisId = '';
  searchSig = signal<string>('');
  searchSigToObserve = toSignal(
    toObservable(this.searchSig).pipe(debounceTime(300), distinctUntilChanged())
  );
  constructor() {
    this.storesStore.emptyStore();
    effect(() => {
      if (this.userStore.selectedProfileId()) {
        this.storesStore.load();
      }
    });
  }

  ngOnInit() {}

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

  openContextMenu($event: { event: any; id: string | undefined }) {
    this.menuOpenedForThisId = $event.id || '';
    this.contextMenu.open($event.event);
  }

  onCloseContextMenu() {
    console.log('onCloseContextMentu');
    this.menuOpenedForThisId = '';
  }

  openAddStoreModal() {
    this.modalService.open(
      ModalAddMyStoreComponent,
      {
        noCloseOnBackgroundClick: false,
        middleMode: true,
      },
      {} as ModalAddMyStoreModel,
      (added: boolean) => {
        if (added && this.userStore.selectedProfileId()) {
          this.storesStore.load();
        }
      }
    );
  }
}
