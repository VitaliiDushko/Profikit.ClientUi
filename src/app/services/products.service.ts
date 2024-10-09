import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { Good } from '../models/good.model';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { mapCompetitorsProducts, mapGood, mapGoods } from './mapper.functions';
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

  getProductById(id: string): Observable<Good | undefined> {
    return this.http.get(`${this.urls.getProductById}${id}`).pipe(
      map((res) => {
        return mapGood(res);
      }),
      catchError((error: HttpErrorResponse) => {
        if (error.status === 404) {
          console.error('404 Not Found', error.message);
        } else if (error.status === 500) {
          console.error('500 Internal Server Error', error.message);
        } else {
          console.error('Something went wrong', error.message);
        }
        return of(undefined);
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

  removeProduct(id: string): Observable<boolean> {
    return this.http.delete(`${this.urls.removeProduct}${id}`).pipe(
      map((res) => {
        return true;
      })
    );
  }

  removeProductLink(id: string): Observable<boolean> {
    return this.http.delete(`${this.urls.removeProductLink}${id}`).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 404) {
          console.error('404 Not Found', error.message);
        } else if (error.status === 500) {
          console.error('500 Internal Server Error', error.message);
        } else {
          console.error('Something went wrong', error.message);
        }
        return of(false);
      }),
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
        catchError((error: HttpErrorResponse) => {
          if (error.status === 404) {
            console.error('404 Not Found', error.message);
            return throwError(() => new Error('404 Not Found'));
          } else if (error.status === 500) {
            console.error('500 Internal Server Error', error.message);
            return throwError(() => new Error('500 Internal Server Error'));
          } else {
            return throwError(() => new Error('Something went wrong'));
          }
        }),
        map((res) => {
          return mapCompetitorsProducts(res);
        })
      );
  }
}
