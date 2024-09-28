import { Component, Injector, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { KeycloakProfile } from 'keycloak-js';
import { KeycloakService } from 'keycloak-angular';
import { UserStore } from '../../store/user.store';
import { SpinnerComponent } from '../spinner/spinner.component';
import { AppStateStore } from '../../store/app-state.store';
import { ModalService } from '../modal/modal.service';
import { TranslationService } from '../../services/translation.service';
import { environment } from '../../../environments/environment';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SpinnerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'Profikit Portal';
  version = environment.version; // Get the version from the environment

  isLoggedIn = false;
  userProfile: KeycloakProfile | null = null;
  private readonly userStore = inject(UserStore);
  private readonly keycloak = inject(KeycloakService);
  private readonly injector = inject(Injector);
  private readonly appStateStore = inject(AppStateStore);
  private readonly modalService = inject(ModalService);
  private readonly translationService = inject(TranslationService);
  private readonly titleService = inject(Title);
  isLoadingWithSpinner = this.appStateStore.isLoadingWithSpinner;

  constructor() {
    this.setTitle();
  }

  setTitle() {
    this.titleService.setTitle(`${this.title} ${this.version}`);
  }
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
