import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { routes } from '../../app.routes';
import { SharedModule } from '../../shared/shared.module';
import { CommonModule } from '@angular/common';
// import { KeycloakProfile } from 'keycloak-js';
// import { KeycloakService } from 'keycloak-angular';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'profikit-clientui';

  public isLoggedIn = false;
  public userProfile: any | null = null;

  constructor() {}//private readonly keycloak: KeycloakService) {}

  public async ngOnInit() {
    //this.isLoggedIn = await this.keycloak.isLoggedIn();

    // if (this.isLoggedIn) {
    //   this.userProfile = await this.keycloak.loadUserProfile();
    // }
  }

  public login() {
    //this.keycloak.login();
  }

  public logout() {
    //this.keycloak.logout();
  }
}
