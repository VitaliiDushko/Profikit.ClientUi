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

  getBrands(): Observable<Brand[]> {
    return this.http.get(`${this.urls.getBrands}`).pipe(
      map((res) => {
        return res as Brand[];
      })
    );
  }

  addBrand(name: string, color: string) {
    return this.http
      .post(`${this.urls.addBrands}`, {
        name,
        color,
      })
      .pipe(
        map((res) => {
          return res as Brand;
        })
      );
  }

  updateBrand(id: string, name: string, color: string) {
    return this.http
      .put(`${this.urls.addBrands}`, {
        id,
        name,
        color,
      })
      .pipe(
        map((res) => {
          return true;
        })
      );
  }

  removeBrand(id: string): Observable<boolean> {
    return this.http.delete(`${this.urls.deleteBrand}?id=${id}`).pipe(
      map((res) => {
        return true;
      })
    );
  }

  assignProductsToBrand(
    brandId: string | null,
    productIds: string[]
  ): Observable<boolean> {
    return this.http
      .post(`${this.urls.assignProductsToBrand}`, {
        categoryOrBrandId: brandId,
        productIds,
      })
      .pipe(
        map((res) => {
          return true;
        })
      );
  }
}
