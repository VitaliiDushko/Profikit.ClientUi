import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { Brand } from '../models/brand.model';

@Injectable({
  providedIn: 'root',
})
export class BrandsService {
  private urls: ProfikitUrls;

  constructor(private http: HttpClient, private configService: ConfigService) {
    this.urls = configService.getUrls();
  }

  getBrands(profileId: string): Observable<Brand[]> {
    return this.http.get(`${this.urls.getBrands}?profileId=${profileId}`).pipe(
      map((res) => {
        return res as Brand[];
      })
    );
  }

  addBrand(profileId: string, name: string, color: string) {
    return this.http
      .post(`${this.urls.addBrands}`, {
        brand: {
          name,
          color,
        },
        profileId,
      })
      .pipe(
        map((res) => {
          return res as Brand;
        })
      );
  }

  removeBrand(id: string): Observable<boolean> {
    return this.http.delete(`${this.urls.deleteBrand}?id=${id}`).pipe(
      map((res) => {
        debugger;
        return true;
      })
    );
  }
}
