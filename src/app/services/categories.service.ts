import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';
import { Observable, map } from 'rxjs';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { mapCategories } from './mapper.functions';

@Injectable({
  providedIn: 'root',
})

export class CategoriesService {
  private urls: ProfikitUrls;
  
  constructor(private http: HttpClient, private configService: ConfigService) { 
    this.urls = configService.getUrls();
  }

  getCategories(): Observable<Category[]> {
    return this.http.get(this.urls.getCategories).pipe(
      map((res) => {
        return mapCategories(res);
      })
    );
  }

}