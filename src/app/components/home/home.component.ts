import { Component, inject } from '@angular/core';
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

@Component({
  selector: 'home',
  standalone: true,
  imports: [
    CommonModule,
    SharedModule,
    SidebarComponent,
    GoodCardComponent,
    TestCompComponent,
    GoodsGridComponent,
    RouterOutlet,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  private readonly store = inject(AppStateStore);
  title = this.store.title;
  isMenuCollapsed = this.store.isMenuCollapsed;
  nextCheck = new Date();
  public isLoggedIn = false;
  public userProfile: KeycloakProfile | null = null;

  constructor(
    private readonly authService: AuthService,
    private readonly pageInfoService: PageInfoService
  ) {}

  public async ngOnInit() {
    this.isLoggedIn = await this.authService.isLoggedIn();

    if (this.isLoggedIn) {
      this.userProfile = await this.authService.getUserProfile();
    }

    var token = await this.authService.getToken();
    console.log(token);
  }

  public login() {
    this.authService.login();
  }

  public logout() {
    this.authService.logout();
  }
}
