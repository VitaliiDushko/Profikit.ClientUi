import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Good } from '../models/good.model';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { mapGoods } from './mapper.functions';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private urls: ProfikitUrls;

  constructor(private http: HttpClient, private configService: ConfigService) {
    this.urls = configService.getUrls();
  }

  getProducts(): Observable<Good[]> {
    debugger;
    return this.http.get(this.urls.getProducts).pipe(map(res => {
      return mapGoods(res);
    }));
  }
}