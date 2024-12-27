import {
  ChangeDetectorRef,
  Component,
  OnInit,
  ViewChild,
  computed,
  effect,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/auth.service';
import { KeycloakProfile } from 'keycloak-js';
import { AppStateStore } from '../../store/app-state.store';
import { RouterLink } from '@angular/router';
import { DropdownComponent } from '../common/dropdown/dropdown.component';
import { UserStore } from '../../store/user.store';
import { ModalService } from '../modal/modal.service';
import { ModalAddEditProfile } from '../modal/modal-add-edit-profile/modal-add-edit-profile.component';
import { ModalAddEditProfileModel } from '../modal/modal-add-edit-profile/modal-add-edit-profile.model';
import { ModalManageProfilesComponent } from '../modal/modal-manage-profiles/modal-manage-profiles.component';
import { ModalManageProfilesModel } from '../modal/modal-manage-profiles/modal-manage-profiles.model';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  selector: 'sidebar',
  standalone: true,
  imports: [CommonModule, TranslateModule, DropdownComponent, RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit {
  /**
   *
   */

  onProfileSelected(profileSelected: { id: string; value: string }) {
    if (this.collapseMenuAfterProfileSelected) {
      this.collapseMenuAfterProfileSelected = false;
      this.skipToggleProfileDropdown = true;
      this.store.updateMenuState(true);
    }
    this.userStore.selectProfile(profileSelected.id);
    setTimeout(() => {
      this.isProfileDropdownOpen = false;
    }, 50);
  }

  private readonly store = inject(AppStateStore);
  private readonly userStore = inject(UserStore);
  private readonly modalService = inject(ModalService);
  readonly translate = inject(TranslateService);
  private selectedProfileId = this.userStore.selectedProfileId;
  private collapseMenuAfterProfileSelected = false;
  private skipToggleProfileDropdown = false;
  private isToggleInProgress = false;
  private profikitProfiles = this.userStore.profiles;
  @ViewChild(DropdownComponent) dropdownComponent!: DropdownComponent;
  selectedLanguage = this.store.selectedLanguage;
  profilesToSelect = computed(() => {
    const profiles = this.profikitProfiles();
    if (profiles === undefined) {
      return [];
    }
    return Object.entries(profiles).map(([id, value]) => ({
      id,
      value: value.name,
    }));
  });
  selectedProfile = computed(() => {
    const profiles = this.profikitProfiles();
    const selectedProfileId = this.selectedProfileId();
    if (profiles === undefined || selectedProfileId === undefined) {
      return { id: '', value: '' };
    }
    return {
      id: selectedProfileId as string,
      value: profiles[selectedProfileId as string].name,
    };
  });
  private userProfile: KeycloakProfile | null = null;

  email: string = '';
  isMenuCollapsed = this.store.isMenuCollapsed;
  firstPartOfEmail: string = '';
  secondPartOfEmail: string = '';
  isMenuCollapsedProgrammatically = this.store.isMenuCollapsedProgrammatically;
  isProfileDropdownOpen = false;
  isMobile = false;
  constructor(
    private readonly authService: AuthService,
    private readonly changeDetectorRef: ChangeDetectorRef,
    private breakpointObserver: BreakpointObserver
  ) {}

  async ngOnInit() {
    this.breakpointObserver
      .observe([Breakpoints.Handset, '(max-width: 1160px)']) // Add a custom breakpoint
      .subscribe((result) => {
        const breakpoints = result.breakpoints;
        this.isMobile = breakpoints[Breakpoints.Handset];
        if (
          !this.isMenuCollapsedProgrammatically() &&
          breakpoints['(max-width: 1160px)'] &&
          !this.isMenuCollapsed()
        ) {
          this.toogleSidebar(true);
        }
      });
    this.userProfile = await this.authService.getUserProfile();
    this.email = this.userProfile?.email || '';
    const temp = this.email.split('@');
    this.dropdownComponent.closed.subscribe(() => {
      this.isProfileDropdownOpen = false;
      this.changeDetectorRef.detectChanges();
      if (this.collapseMenuAfterProfileSelected) {
        this.store.updateMenuState(true);
        this.skipToggleProfileDropdown = false;
        this.isToggleInProgress = false;
        this.collapseMenuAfterProfileSelected = false;
      }
    });
    if (temp?.length > 1) {
      this.firstPartOfEmail = this.email.split('@')[0];
      this.secondPartOfEmail = this.email.split('@')[1];
    }
  }

  toogleProfileDropdown() {
    if (this.skipToggleProfileDropdown) {
      this.skipToggleProfileDropdown = false;
      return;
    }

    if (this.isToggleInProgress) {
      return;
    }
    this.isToggleInProgress = true;

    if (this.isMenuCollapsed()) {
      this.store.updateMenuState(false);
      this.collapseMenuAfterProfileSelected = true;
      setTimeout(() => {
        this.isProfileDropdownOpen = true;
        this.isToggleInProgress = false;
        this.changeDetectorRef.detectChanges();
      });
    } else {
      this.isProfileDropdownOpen = !this.isProfileDropdownOpen;
      this.isToggleInProgress = false;
      this.changeDetectorRef.detectChanges();
    }
  }

  manageProfiles() {
    this.dropdownComponent.closeDropdown();
    this.modalService.open(
      ModalManageProfilesComponent,
      {
        noCloseOnBackgroundClick: true,
        middleMode: true,
      },
      {} as ModalManageProfilesModel,
      (data: any) => {}
    );
  }

  toogleSidebar(toogleProgrammatically: boolean = false) {
    if (this.isMobile) {
      this.toggleFloatingSidebar();
    } else {
      if (this.isProfileDropdownOpen) {
        this.isProfileDropdownOpen = false;
      }
      this.store.updateMenuState(
        !this.isMenuCollapsed(),
        toogleProgrammatically
      );
    }
  }

  logout() {
    this.authService.logout();
  }

  menuCssClass(route: string): string {
    return `menu-anchor ${this.selectedLanguage()} ${
      this.store.currentPagePath().startsWith(route) ? 'selected' : ''
    }`;
  }

  toggleFloatingSidebar() {
    if (this.isMobile) {
      const sidebarElement = document.querySelector('.sidebar')!;
      const backdropElement = document.querySelector('.sidebar-backdrop')!;
      const isVisible = sidebarElement.classList.contains('floating');

      if (isVisible) {
        sidebarElement.classList.remove('floating');
        backdropElement.classList.remove('visible');
      } else {
        sidebarElement.classList.add('floating');
        backdropElement.classList.add('visible');
      }
    }
  }

  async getUserProfile(): Promise<string | undefined> {
    if (!this.userProfile) {
      this.userProfile = await this.authService.loadUserProfile();
    }
    return this.userProfile?.email;
  }
}
