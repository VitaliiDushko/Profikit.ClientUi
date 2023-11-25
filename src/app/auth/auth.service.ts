import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { from, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private keycloakService: KeycloakService) {}

  login(): Observable<void> {
    return from(this.keycloakService.login());
  }

  logout(): Observable<void> {
    return from(this.keycloakService.logout());
  }

  getToken(): Observable<string> {
    return from(this.keycloakService.getToken());
  }

  isLoggedIn(): boolean {
    return this.keycloakService.isLoggedIn();
  }

//   getUserRoles(): Observable<string[]> {
//     return from(this.keycloakService.loadUserProfile().then(profile => profile.roles || []));
//   }
}