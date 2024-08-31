import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Good } from '../models/good.model';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { mapCompetitorsProducts, mapGoods } from './mapper.functions';
import { CompetitorsProduct } from '../models/competitors-product.model';
import { ProfikitProfile } from '../models/profile.model';
import { ProfikitTariff } from '../models/tariff.model';
import { AssignInitialTariff } from '../models/assign-initial-tariff.model';
import { ModalService } from '../components/modal/modal.service';
import { ModalCutomerTypeComponent } from '../components/modal/modal-cutomer-type/modal-cutomer-type.component';
import { ModalCustomerTypeModel } from '../components/modal/modal-cutomer-type/modal-cutomer-type.model';
import { AppStateStore } from '../store/app-state.store';

@Injectable({
  providedIn: 'root',
})
export class ProfikitUserService {
  private urls: ProfikitUrls;
  private appState = inject(AppStateStore);
  constructor(
    private http: HttpClient,
    private configService: ConfigService,
    private modalService: ModalService
  ) {
    this.urls = configService.getUrls();
  }

  getProfiles(): Observable<ProfikitProfile[]> {
    return this.http.get<ProfikitProfile[]>(this.urls.getUserProfiles).pipe(
      map((res) => {
        return res;
      })
    );
  }

  getTariff(): Observable<ProfikitTariff> {
    return this.http.get<ProfikitTariff>(this.urls.getUserTariff).pipe(
      map((res) => {
        return res;
      })
    );
  }

  assignInitialTariff(): Observable<AssignInitialTariff> {
    return new Observable<AssignInitialTariff>((observer) => {
      this.modalService.open(
        ModalCutomerTypeComponent,
        {
          noCloseOnBackgroundClick: false,
          smallMode: true,
        },
        {} as ModalCustomerTypeModel,
        ({ customerType }) => {
          console.log('Customer Type Selected');
          console.log(customerType);
          this.appState.loadingWithSpinner(true);
          this.http
            .get<AssignInitialTariff>(
              `${this.urls.assignInitialTariff}?customerType=${customerType}`
            )
            .pipe(
              map((res) => {
                return res;
              })
            )
            .subscribe({
              next: (res) => {
                observer.next(res);
                observer.complete();
                this.appState.loadingWithSpinner(false);
              },
              error: (err) => {
                observer.error(err);
                this.appState.loadingWithSpinner(false);
              },
            });
        }
      );
    });
  }

  createProfile(
    name: string,
    scanFrequencyHours: number[]
  ): Observable<ProfikitProfile> {
    return this.http
      .post<ProfikitProfile>(this.urls.createUserProfile, {
        name,
        scanFrequencyHours,
      })
      .pipe(
        map((res) => {
          return res;
        })
      );
  }

  updateProfile(
    id: string,
    name: string,
    scanFrequencyHours?: number[]
  ): Observable<ProfikitProfile> {
    return this.http
      .put<ProfikitProfile>(this.urls.createUserProfile, {
        id,
        name,
        scanFrequencyHours,
      })
      .pipe(
        map((res) => {
          return res;
        })
      );
  }
}
