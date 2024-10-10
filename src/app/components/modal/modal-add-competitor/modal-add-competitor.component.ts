import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LinksService } from '../../../services/links.service';
import { ModalService } from '../modal.service';
import { UserStore } from '../../../store/user.store';
import { IModal } from '../modal-data.interface';
import { ModalAddCompetitorModel } from './modal-add-competitor.model';
import { RouterLink } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'modal-add-competitor',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, TranslateModule],
  templateUrl: './modal-add-competitor.component.html',
  styleUrls: ['./modal-add-competitor.component.scss'],
})
export class ModalAddCompetitorComponent
  implements IModal<ModalAddCompetitorModel, boolean>
{
  isAutoMode: boolean = false;
  competitorUrl: string = '';
  errorMessage = '';
  isLoading = false;
  isCompetitorAdded = false;

  private userStore = inject(UserStore);

  constructor(
    private modalService: ModalService,
    private linksService: LinksService,
    private translator: TranslateService
  ) {}

  setData(data: ModalAddCompetitorModel): void {}
  getData(): boolean {
    return this.isCompetitorAdded;
  }

  addCompetitor() {
    this.isLoading = true;
    this.linksService.addCompetitorStore(this.competitorUrl).subscribe({
      next: (res) => {
        this.isCompetitorAdded = true;
        this.modalService.close();
        console.log(res);
      },
      error: (err) => {
        this.errorMessage = this.translator.instant(
          'PAGES.COMPETITORS.MODAL_ADD_COMPETITOR.ERROR_MSG'
        );
        console.log(err);
        this.isLoading = false;
      },
    });
  }

  switchMode(isAuto: boolean) {
    this.isAutoMode = isAuto;
  }

  closeModal() {
    this.modalService.close();
  }
}
