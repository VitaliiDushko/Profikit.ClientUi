import { Component, Injector, effect, inject } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { routes } from '../../app.routes';
import { SharedModule } from '../../shared/shared.module';
import { CommonModule } from '@angular/common';
import { KeycloakProfile } from 'keycloak-js';
import { KeycloakService } from 'keycloak-angular';
import { UserStore } from '../../store/user.store';
import { SpinnerComponent } from '../spinner/spinner.component';
import { AppStateStore } from '../../store/app-state.store';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SpinnerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'profikit-clientui';

  isLoggedIn = false;
  userProfile: KeycloakProfile | null = null;
  private readonly userStore = inject(UserStore);
  private readonly keycloak = inject(KeycloakService);
  private readonly injector = inject(Injector);
  private readonly appStateStore = inject(AppStateStore);
  isLoadingWithSpinner = this.appStateStore.isLoadingWithSpinner;

  public async ngOnInit() {
    this.isLoggedIn = await this.keycloak.isLoggedIn();

    if (this.isLoggedIn) {
      this.userProfile = await this.keycloak.loadUserProfile();
      this.userStore.updateKeycloakProfile(this.userProfile);
    }
  }
  public login() {
    const { origin } = window.location;
    this.keycloak.login({
      redirectUri: `${origin}/home`,
    });
  }

  public logout() {
    this.keycloak.logout();
  }
}
