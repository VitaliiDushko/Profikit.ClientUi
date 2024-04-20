import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';
import { KeycloakProfile } from 'keycloak-js';

@Component({
  selector: 'sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit {
  /**
   *
   */

  private userProfile: KeycloakProfile | null = null;

  email: string = '';
  expanded = true;

  constructor(private readonly authService: AuthService) {}

  async ngOnInit() {
    this.userProfile = await this.authService.getUserProfile();
    this.email = this.userProfile?.email || '';
  }

  toogleSidebar(expanded: boolean) {
    this.expanded = expanded;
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
