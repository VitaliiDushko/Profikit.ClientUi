import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';
import { KeycloakProfile } from 'keycloak-js';
import { AppStateStore } from '../../store/app-state.store';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit {
  /**
   *
   */
  private readonly store = inject(AppStateStore);
  private userProfile: KeycloakProfile | null = null;

  email: string = '';
  isMenuCollapsed = this.store.isMenuCollapsed;
  firstPartOfEmail: string = '';
  secondPartOfEmail: string = '';
  constructor(private readonly authService: AuthService) {}

  async ngOnInit() {
    this.userProfile = await this.authService.getUserProfile();
    this.email = this.userProfile?.email || '';
    const temp = this.email.split('@');
    if (temp?.length > 1) {
      this.firstPartOfEmail = this.email.split('@')[0];
      this.secondPartOfEmail = this.email.split('@')[1];
    }
  }

  toogleSidebar() {
    this.store.updateMenuState(!this.isMenuCollapsed());
  }

  logout() {
    this.authService.logout();
  }

  async getUserProfile(): Promise<string | undefined> {
    if (!this.userProfile) {
      this.userProfile = await this.authService.loadUserProfile();
    }
    return this.userProfile?.email;
  }
}
