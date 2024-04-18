import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { KeycloakProfile } from 'keycloak-js';
import { from, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private userProfile: KeycloakProfile | null = null;

  constructor(private keycloakService: KeycloakService) {}

  async getUserProfile(): Promise<KeycloakProfile | null> {
    if (this.userProfile) {
      return this.userProfile;
    }
    this.userProfile = await this.keycloakService.loadUserProfile();
    return this.userProfile;
  }

  login(): Promise<void> {
    return this.keycloakService.login();
  }

  logout(): Promise<void> {
    return this.keycloakService.logout();
  }

  getTokenObservable(): Observable<string> {
    return from(this.keycloakService.getToken());
  }

  getToken(): Promise<string> {
    return this.keycloakService.getToken();
  }

  isLoggedIn(): boolean {
    return this.keycloakService.isLoggedIn();
  }

  loadUserProfile(): Promise<KeycloakProfile | null> {
    return this.keycloakService.loadUserProfile();
  }

  //   getUserRoles(): Observable<string[]> {
  //     return from(this.keycloakService.loadUserProfile().then(profile => profile.roles || []));
  //   }
}
