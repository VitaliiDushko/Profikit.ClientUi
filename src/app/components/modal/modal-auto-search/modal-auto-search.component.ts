import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../modal.service';
import { IModal } from '../modal-data.interface';
import { ModalAutoSearchModel } from './modal-auto-search.model';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { SimpleDropdownComponent } from '../../common/simple-dropdown/simple-dropdown.component';
import { SettingsService } from '../../../services/settings.service';
import { WebSearcherService } from '../../../services/web-searcher.service';

@Component({
  selector: 'modal-auto-search',
  standalone: true,
  imports: [
    CommonModule,
    SimpleDropdownComponent,
    FormsModule,
    RouterLink,
    TranslateModule,
  ],
  templateUrl: './modal-auto-search.component.html',
  styleUrls: ['./modal-auto-search.component.scss'],
})
export class ModalAutoSearchComponent
  implements IModal<ModalAutoSearchModel, boolean>, OnInit
{
  // languagesToSelect = computed(() => {
  //   return this.languages().map((language) => ({
  //     id: language,
  //     value: this.getLanguageFullName(language),
  //   }));
  // });
  private readonly urlPattern = /^(http:\/\/|https:\/\/)/i;
  private readonly domainPattern = /^(?:https?:\/\/)?((?:[\w-]+\.)+[\w-]+)/i;

  get title(): string {
    return `MODAL_AUTO_SEARCH.TITLE`;
  }

  links: string[] = [];
  enteredLink: string = '';
  errorMessage = '';
  countryIsNotSelected = false;
  addOnlyIfInList: boolean = false;
  countries: Array<{ id: string; value: string }> = [];
  maxCompetitorsPerProduct!: number;
  selectedCountry: { id: string; value: string } = { id: '', value: '' };
  selectedCompetitorsNumber: { id: string; value: string } = {
    id: '',
    value: '',
  };
  get listOfCompetitorsNumber() {
    return Array.from({ length: this.maxCompetitorsPerProduct }, (_, i) => ({
      id: (i + 1).toString(),
      value: (i + 1).toString(),
    }));
  }
  // get btnText(): string {
  //   return `MODAL_MANAGE_PROFILES.MODAL_ADD_EDIT_PROFILE.${
  //     !this.existingId ? 'BTN_ADD' : 'BTN_SAVE'
  //   }`;
  // }

  constructor(
    private modalService: ModalService,
    private settingsService: SettingsService,
    private webSearchService: WebSearcherService
  ) {
    // effect(
    //   () => {
    //   },
    //   { allowSignalWrites: true }
    // );
  }

  ngOnInit() {
    this.settingsService.getSettings().subscribe((settings) => {
      debugger;
      this.maxCompetitorsPerProduct = settings.maxCompetitorsPerProduct;
      this.countries = settings.countries.map((country) => ({
        id: country.id,
        value: country.name,
      }));
      this.selectedCompetitorsNumber = this.listOfCompetitorsNumber[0];
    });
  }

  setData(data: ModalAutoSearchModel): void {}

  getData(): boolean {
    return true;
  }

  addLink() {
    if (!this.enteredLink) {
      this.errorMessage = 'MODAL_AUTO_SEARCH.ERRORS.EMPTY_LINK';
      return;
    }

    if (!this.urlPattern.test(this.enteredLink)) {
      this.errorMessage = 'MODAL_AUTO_SEARCH.ERRORS.INVALID_LINK';
      return;
    }

    const match = this.enteredLink.match(this.domainPattern);

    if (match && match[1] && this.links.indexOf(match[1]) === -1) {
      const domain = match[1]; // Extracted full domain name including subdomain
      this.links.push(domain); // Add the domain to the links array
      this.enteredLink = '';
      this.errorMessage = ''; // Clear any previous error message
    } else if (match && match[1] && this.links.indexOf(match[1]) !== -1) {
      this.errorMessage = 'MODAL_AUTO_SEARCH.ERRORS.LINK_IS_THERE';
    } else {
      this.errorMessage = 'MODAL_AUTO_SEARCH.ERRORS.INVALID_LINK';
    }
  }

  removeLink(link: string) {
    this.links = this.links.filter((l) => l !== link);
  }

  startSearch() {
    if (this.validate()) {
      this.webSearchService
        .startWebSearch({
          countryId: this.selectedCountry.id,
          maxCompetitors: parseInt(this.selectedCompetitorsNumber.value),
          priorityList: this.links,
          addOnlyIfInThePriorityList: this.addOnlyIfInList,
        })
        .subscribe({
          next: () => {
            this.modalService.close();
          },
          error: (error) => {
            console.error(error);
            this.modalService.close();
          },
        });
    }
  }

  close() {
    this.modalService.close();
  }

  onCountrySelected(country: { id: string; value: string }) {
    this.selectedCountry = country;
  }

  onMaxCompetitorsSelected(maxCompetitors: { id: string; value: string }) {
    this.selectedCompetitorsNumber = maxCompetitors;
  }

  private validate(): boolean {
    if (!this.selectedCountry.id) {
      this.countryIsNotSelected = true;
      this.errorMessage = 'MODAL_AUTO_SEARCH.ERRORS.NO_COUNTRY';
      return false;
    }
    this.countryIsNotSelected = false;
    return true;
  }
}
