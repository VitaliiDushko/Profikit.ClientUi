import { Component, OnInit, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';
import { KeycloakProfile } from 'keycloak-js';
import { AppStateStore } from '../../store/app-state.store';
import { RouterLink } from '@angular/router';
import { DropdownComponent } from '../common/dropdown/dropdown.component';
import { UserStore } from '../../store/user.store';

@Component({
  selector: 'sidebar',
  standalone: true,
  imports: [CommonModule, DropdownComponent, RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit {
  /**
   *
   */
  onProfileSelected(profileSelected: { id: string; value: string }) {
    this.userStore.selectProfie(profileSelected.id);
  }
  private readonly store = inject(AppStateStore);
  private readonly userStore = inject(UserStore);
  private selectedProfileId = this.userStore.selectedProfileId;
  private profikitProfiles = this.userStore.profiles;
  profilesToSelect = computed(() => {
    const profiles = this.profikitProfiles();
    if (profiles === undefined) {
      return [];
    }
    return Object.entries(profiles).map(([id, value]) => ({ id, value }));
  });
  selectedProfile = computed(() => {
    const profiles = this.profikitProfiles();
    const selectedProfileId = this.selectedProfileId();
    if (profiles === undefined || selectedProfileId === undefined) {
      return { id: '', value: '' };
    }
    return {
      id: selectedProfileId as string,
      value: profiles[selectedProfileId as string],
    };
  });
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

  createProfile() {
    this.userStore.createProfile({
      name: 'New Profile',
      scanFrequencyHours: [1, 2, 3],
    });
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
