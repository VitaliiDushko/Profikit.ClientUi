import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { KeycloakProfile } from 'keycloak-js';
import { KeycloakService } from 'keycloak-angular';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { GoodCardComponent } from '../good-card/good-card.component';
import { TestCompComponent } from '../test-comp/test-comp.component';
import { GoodsGridComponent } from '../goods-grid/goods-grid.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'home',
  standalone: true,
  imports: [SharedModule, SidebarComponent, GoodCardComponent, TestCompComponent, GoodsGridComponent, RouterOutlet],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  title = 'profikit-clientui';

  public isLoggedIn = false;
  public userProfile: KeycloakProfile | null = null;

  constructor(private readonly keycloak: KeycloakService) {}

  public async ngOnInit() {
    this.isLoggedIn = await this.keycloak.isLoggedIn();

    if (this.isLoggedIn) {
      this.userProfile = await this.keycloak.loadUserProfile();
    }

    
    var token = await this.keycloak.getToken();
    console.log(token);
  }

  public login() {
    this.keycloak.login();
  }

  public logout() {
    this.keycloak.logout();
  }
}
