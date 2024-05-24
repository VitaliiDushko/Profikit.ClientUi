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

  getCategories(profileId: string): Observable<Category[]> {
    return this.http
      .get(`${this.urls.getCategories}?profileId=${profileId}`)
      .pipe(
        map((res) => {
          return res as Category[];
        })
      );
  }

  addCategories(profileId: string, name: string, color: string) {
    return this.http
      .post(`${this.urls.addCategory}`, {
        category: {
          name,
        },
        profileId,
      })
      .pipe(
        map((res) => {
          debugger;
          return res as Category;
        })
      );
  }
}
