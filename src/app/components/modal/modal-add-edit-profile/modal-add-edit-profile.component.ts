import { Component, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ModalService } from '../modal.service';
import { UserStore } from '../../../store/user.store';
import { IModal } from '../modal-data.interface';
import { ModalAddEditProfileModel } from './modal-add-edit-profile.model';
import { RouterLink } from '@angular/router';
import { ColorPickerComponent } from '../../common/color-picker/color-picker.component';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'modal-add-profile',
  standalone: true,
  imports: [
    CommonModule,
    ColorPickerComponent,
    FormsModule,
    RouterLink,
    TranslateModule,
  ],
  templateUrl: './modal-add-edit-profile.component.html',
  styleUrls: ['./modal-add-edit-profile.component.scss'],
})
export class ModalAddEditProfile
  implements IModal<ModalAddEditProfileModel, boolean>
{
  private readonly userStore = inject(UserStore);
  private existingId: string | undefined;
  selectedName = '';
  scanNumbers = signal<number>(0);
  dataIsSet = false;
  tariff = this.userStore.tariff;
  hours: Array<{
    value: number;
    displayValue: string;
    selected: boolean;
    disabled: boolean;
  }> = [
    { value: 0, displayValue: '00:00', selected: false, disabled: false },
    { value: 1, displayValue: '01:00', selected: false, disabled: false },
    { value: 2, displayValue: '02:00', selected: false, disabled: false },
    { value: 3, displayValue: '03:00', selected: false, disabled: false },
    { value: 4, displayValue: '04:00', selected: false, disabled: false },
    { value: 5, displayValue: '05:00', selected: false, disabled: false },
    { value: 6, displayValue: '06:00', selected: false, disabled: false },
    { value: 7, displayValue: '07:00', selected: false, disabled: false },
    { value: 8, displayValue: '08:00', selected: false, disabled: false },
    { value: 9, displayValue: '09:00', selected: false, disabled: false },
    { value: 10, displayValue: '10:00', selected: false, disabled: false },
    { value: 11, displayValue: '11:00', selected: false, disabled: false },
    { value: 12, displayValue: '12:00', selected: false, disabled: false },
    { value: 13, displayValue: '13:00', selected: false, disabled: false },
    { value: 14, displayValue: '14:00', selected: false, disabled: false },
    { value: 15, displayValue: '15:00', selected: false, disabled: false },
    { value: 16, displayValue: '16:00', selected: false, disabled: false },
    { value: 17, displayValue: '17:00', selected: false, disabled: false },
    { value: 18, displayValue: '18:00', selected: false, disabled: false },
    { value: 19, displayValue: '19:00', selected: false, disabled: false },
    { value: 20, displayValue: '20:00', selected: false, disabled: false },
    { value: 21, displayValue: '21:00', selected: false, disabled: false },
    { value: 22, displayValue: '22:00', selected: false, disabled: false },
    { value: 23, displayValue: '23:00', selected: false, disabled: false },
  ];

  get title(): string {
    return `MODAL_MANAGE_PROFILES.MODAL_ADD_EDIT_PROFILE.${
      !this.existingId ? 'TITLE_ADD' : 'TITLE_EDIT'
    }`;
  }
  get btnText(): string {
    return `MODAL_MANAGE_PROFILES.MODAL_ADD_EDIT_PROFILE.${
      !this.existingId ? 'BTN_ADD' : 'BTN_SAVE'
    }`;
  }

  constructor(private modalService: ModalService) {
    effect(
      () => {
        if (this.dataIsSet && !this.existingId) {
          const scanFrequencyRate = this.tariff()?.scanFrequencyRate;
          if (scanFrequencyRate !== undefined) {
            this.selectHoursEvenly(scanFrequencyRate);
          }
        }
      },
      { allowSignalWrites: true }
    );
  }

  setData(data: ModalAddEditProfileModel): void {
    this.existingId = data.existingId;
    this.selectedName = data.existingName || '';
    this.dataIsSet = true;
    if (data.existingId && data.scanFrequencyHours?.length) {
      this.selectConcreteHours(data.scanFrequencyHours);
    }
  }

  getData(): boolean {
    return true;
  }

  close() {
    this.modalService.close();
  }

  addOrEditProfile() {
    console.log('Add or Edit Profile');
    if (this.existingId) {
      this.userStore.updateProfile({
        id: this.existingId,
        name: this.selectedName,
        scanFrequencyHours: this.hours
          .filter((h) => h.selected)
          .map((h) => h.value),
      });
    } else {
      this.userStore.createProfile({
        name: this.selectedName,
        scanFrequencyHours: this.hours
          .filter((h) => h.selected)
          .map((h) => h.value),
      });
    }
    setTimeout(() => {
      this.modalService.close();
    });
  }

  selectUnselectHour(hour: {
    value: number;
    displayValue: string;
    selected: boolean;
    disabled: boolean;
  }) {
    if (hour.disabled) {
      return;
    }
    hour.selected = !hour.selected;
    const selectedNumbers = this.hours.filter((h) => h.selected).length;
    this.scanNumbers.set(selectedNumbers);
    if (selectedNumbers === this.tariff()?.scanFrequencyRate) {
      this.disableHours();
    } else {
      this.enableHours();
    }
  }

  private disableHours() {
    this.hours.forEach((h) => {
      if (!h.selected) {
        h.disabled = true;
      }
    });
  }

  private enableHours() {
    this.hours.forEach((h) => {
      h.disabled = false;
    });
  }

  private selectConcreteHours(scanFrequencyHours: number[]) {
    scanFrequencyHours.forEach((hour) => {
      this.hours[hour].selected = true;
    });
    this.scanNumbers.set(this.hours.filter((h) => h.selected).length);
    if (this.scanNumbers() === this.tariff()?.scanFrequencyRate) {
      this.disableHours();
    }
  }

  private selectHoursEvenly(totalSelections: number) {
    if (totalSelections >= 24) {
      this.hours.forEach((h) => {
        h.selected = true;
      });
    } else {
      // Calculate the interval for selection to distribute selections evenly
      const interval = 24 / (totalSelections - 1);

      for (let i = 0; i < totalSelections; i++) {
        // Calculate the index of the hour to be selected
        let index = Math.round(i * interval);

        // Ensure the last selection is always the last hour
        if (i === totalSelections - 1) {
          index = 24 - 1;
        }

        this.hours[index].selected = true;
      }
    }
    this.scanNumbers.set(this.hours.filter((h) => h.selected).length);
    this.disableHours();
  }
}
