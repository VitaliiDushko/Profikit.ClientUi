import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Good } from '../models/good.model';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { mapCompetitorsProducts, mapGoods } from './mapper.functions';
import { CompetitorsProduct } from '../models/competitors-product.model';
import { RemoveProductsModel } from '../models/remove-products.model';
import { ReducedProduct } from '../models/reduced-product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private urls: ProfikitUrls;

  constructor(private http: HttpClient, private configService: ConfigService) {
    this.urls = configService.getUrls();
  }

  getReducedProducts(
    filter: string | undefined = undefined,
    take: number | undefined = undefined,
    skip: number | undefined = undefined,
    categoryId: string | undefined = undefined,
    brandId: string | undefined = undefined,
    onlyWithoutCategory: boolean = false,
    onlyWithoutBrand: boolean = false
  ): Observable<ReducedProduct[]> {
    let params = `?onlyWithoutCategory=${onlyWithoutCategory}&onlyWithoutBrand=${onlyWithoutBrand}`;
    if (filter) {
      params += `&filter=${filter}`;
    }
    if (take !== undefined) {
      params += `&take=${take}`;
    }
    if (skip !== undefined) {
      params += `&skip=${skip}`;
    }
    if (categoryId) {
      params += `&categoryId=${categoryId}`;
    }
    if (brandId) {
      params += `&brandId=${brandId}`;
    }
    return this.http.get(`${this.urls.getReducedProducts}${params}`).pipe(
      map((res) => {
        return res as ReducedProduct[];
      })
    );
  }

  getProducts(): Observable<Good[]> {
    return this.http.get(this.urls.getProducts).pipe(
      map((res) => {
        return mapGoods(res);
      })
    );
  }

  removeProducts(ids: string[]): Observable<boolean> {
    return this.http
      .delete(this.urls.removeProducts, {
        body: {
          idsToRemove: ids,
        } as RemoveProductsModel,
      })
      .pipe(
        map((res) => {
          return true;
        })
      );
  }

  getCompetitorsProductsList(
    productId: string
  ): Observable<CompetitorsProduct[]> {
    return this.http
      .get(`${this.urls.getCompetitorsProductsList}/${productId}`)
      .pipe(
        map((res) => {
          return mapCompetitorsProducts(res);
        })
      );
  }
}
