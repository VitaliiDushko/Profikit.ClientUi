import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';
import { Observable, map } from 'rxjs';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private urls: ProfikitUrls;

  constructor(private http: HttpClient, private configService: ConfigService) {
    this.urls = configService.getUrls();
  }

  getCategories(): Observable<Category[]> {
    return this.http.get(`${this.urls.getCategories}`).pipe(
      map((res) => {
        return res as Category[];
      })
    );
  }

  addCategory(name: string, color: string) {
    return this.http
      .post(`${this.urls.addCategory}`, {
        name,
        color,
      })
      .pipe(
        map((res) => {
          return res as Category;
        })
      );
  }

  updateCategory(id: string, name: string, color: string) {
    return this.http
      .put(`${this.urls.addCategory}`, {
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

  removeCategory(id: string): Observable<boolean> {
    return this.http.delete(`${this.urls.deleteCategory}?id=${id}`).pipe(
      map((res) => {
        return true;
      })
    );
  }

  assignProductsToCategory(
    categoryId: string | null,
    productIds: string[]
  ): Observable<boolean> {
    return this.http
      .post(`${this.urls.assignProductsToCategory}`, {
        categoryOrBrandId: categoryId,
        productIds,
      })
      .pipe(
        map((res) => {
          return true;
        })
      );
  }
}
