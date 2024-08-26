import { Injectable } from '@angular/core';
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

@Injectable({
  providedIn: 'root',
})
export class ProfikitUserService {
  private urls: ProfikitUrls;

  constructor(private http: HttpClient, private configService: ConfigService) {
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
    return this.http
      .get<AssignInitialTariff>(this.urls.assignInitialTariff)
      .pipe(
        map((res) => {
          return res;
        })
      );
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
