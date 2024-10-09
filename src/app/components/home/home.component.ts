import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  OnInit,
  ViewChild,
  inject,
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

@Component({
  selector: 'home',
  standalone: true,
  imports: [
    CommonModule,
    SharedModule,
    TranslateModule,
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
  isLoadingWithSpinner = this.store.isLoadingWithSpinner;
  title = this.store.title;
  subtitle = this.store.subtitle;
  isMenuCollapsed = this.store.isMenuCollapsed;
  copyInProgress = false;
  nextCheck = new Date();
  public isLoggedIn = false;
  public userProfile: KeycloakProfile | null = null;
  @ViewChild(ModalComponent) parentModal!: ModalComponent;
  constructor(
    private readonly authService: AuthService,
    private readonly modalService: ModalService,
    private readonly pageInfoService: PageInfoService,
    private cdr: ChangeDetectorRef
  ) {}

  public async ngOnInit() {
    this.isLoggedIn = await this.authService.isLoggedIn();

    if (this.isLoggedIn) {
      this.userProfile = await this.authService.getUserProfile();
    }

    var token = await this.authService.getToken();
    console.log(token);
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
}
