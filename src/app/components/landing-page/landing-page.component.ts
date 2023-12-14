import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KeycloakProfile } from 'keycloak-js';
import { KeycloakService } from 'keycloak-angular';
import { SharedModule } from '../../shared/shared.module';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [SharedModule, CommonModule],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent {
  title = 'profikit-clientui';

  public isLoggedIn = false;
  public userProfile: KeycloakProfile | null = null;

  constructor(private readonly keycloak: KeycloakService) {}

  public async ngOnInit() {
    this.isLoggedIn = await this.keycloak.isLoggedIn();

    if (this.isLoggedIn) {
      this.userProfile = await this.keycloak.loadUserProfile();
    }
  }

  public login() {
    const {
      origin
    } = window.location
    this.keycloak.login({
      redirectUri: `${origin}/home`
    });
  }

  public logout() {
    this.keycloak.logout();
  }
}
