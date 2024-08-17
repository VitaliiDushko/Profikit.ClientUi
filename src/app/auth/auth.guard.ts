import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
  UrlTree,
} from '@angular/router';
import { KeycloakAuthGuard, KeycloakService } from 'keycloak-angular';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard extends KeycloakAuthGuard {
  constructor(router: Router, protected readonly keycloak: KeycloakService) {
    super(router, keycloak);
  }

  async isAccessAllowed(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Promise<boolean | UrlTree> {
    // If the user is not authenticated, we redirect to the landing page.
    if (!this.authenticated) {
      // Redirect the user to the landing page
      const { origin } = window.location;
      this.keycloak.login({
        redirectUri: `${origin}/home`,
      });
      return false;
    }

    // Allow the user to access the route if they are authenticated.
    return this.authenticated;
  }
}
