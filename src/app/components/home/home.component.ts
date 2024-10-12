import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  OnInit,
  ViewChild,
  WritableSignal,
  effect,
  inject,
  signal,
} from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { KeycloakProfile } from 'keycloak-js';
import { KeycloakService } from 'keycloak-angular';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { GoodCardComponent } from '../good-card/good-card.component';
import { TestCompComponent } from '../test-comp/test-comp.component';
import { GoodsGridComponent } from '../goods-grid/goods-grid.component';
import { RouterOutlet } from '@angular/router';
import { AuthService } from '../../auth/auth.service';
import { PageInfoService } from '../../services/page-info.service';
import { AppStateStore } from '../../store/app-state.store';
import { CommonModule } from '@angular/common';
import { ModalComponent } from '../modal/modal.component';
import { ModalService } from '../modal/modal.service';
import { SpinnerComponent } from '../spinner/spinner.component';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { toObservable } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, Subscription } from 'rxjs';
import { titlesToHaveSearch } from '../../constants/constants';

@Component({
  selector: 'home',
  standalone: true,
  imports: [
    CommonModule,
    SharedModule,
    TranslateModule,
    FormsModule,
    SidebarComponent,
    GoodCardComponent,
    TestCompComponent,
    GoodsGridComponent,
    SpinnerComponent,
    ModalComponent,
    RouterOutlet,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, AfterViewInit {
  private readonly store = inject(AppStateStore);
  private readonly selectedLanguage = this.store.selectedLanguage;
  private readonly titlesToHaveSearch = titlesToHaveSearch;
  isLoadingWithSpinner = this.store.isLoadingWithSpinner;
  title = this.store.title;
  subtitle = this.store.subtitle;
  isMenuCollapsed = this.store.isMenuCollapsed;
  copyInProgress = false;
  nextCheck = new Date();
  public isLoggedIn = false;
  public userProfile: KeycloakProfile | null = null;
  @ViewChild(ModalComponent) parentModal!: ModalComponent;
  searchSig = signal('');
  searchSigToObserve = toObservable(this.searchSig).pipe(
    debounceTime(300),
    distinctUntilChanged()
  );
  subscriptions: Subscription[] = [];

  constructor(
    private readonly authService: AuthService,
    private readonly modalService: ModalService,
    private readonly pageInfoService: PageInfoService,
    private cdr: ChangeDetectorRef
  ) {
    effect(
      () => {
        console.log('filterUpdateTriggered');
        this.searchSig.set(this.store.getFilterForCurrentPage());
      },
      { allowSignalWrites: true }
    );
  }

  public async ngOnInit() {
    this.isLoggedIn = await this.authService.isLoggedIn();

    if (this.isLoggedIn) {
      this.userProfile = await this.authService.getUserProfile();
    }

    var token = await this.authService.getToken();
    setTimeout(() => {
      this.subscriptions.push(
        this.searchSigToObserve.subscribe((res) => {
          this.store.updateFilter(res);
        })
      );
    }, 300);
  }

  ngOnDestroy() {
    this.subscriptions.forEach((s) => s.unsubscribe());
  }

  ngAfterViewInit() {
    this.modalService.setParentModalComponent(this.parentModal);
  }

  public login() {
    this.authService.login();
  }

  public logout() {
    this.authService.logout();
  }

  async copyToClipboard(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.subtitle());
      this.copyInProgress = true;
      this.cdr.detectChanges();
      setTimeout(() => {
        this.copyInProgress = false;
        this.cdr.detectChanges();
      }, 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  }

  statusBarCssClass() {
    return `status-bar ${
      this.isMenuCollapsed() ? 'menu-collapsed ' : ' '
    } ${this.selectedLanguage()}`;
  }

  isSearchBoxVisible() {
    return this.titlesToHaveSearch.includes(this.title());
  }
}
