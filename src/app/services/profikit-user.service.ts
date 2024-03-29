import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Good } from '../models/good.model';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { mapCompetitorsProducts, mapGoods } from './mapper.functions';
import { CompetitorsProduct } from '../models/competitors-product.model';

@Injectable({
  providedIn: 'root',
})
export class ProfikitUserService {
  private urls: ProfikitUrls;

  constructor(private http: HttpClient, private configService: ConfigService) {
    this.urls = configService.getUrls();
  }

  getProfiles(): Observable<any[]> {
    return this.http.get<any[]>(this.urls.getUserProfiles).pipe(
      map((res) => {
        return res;
      })
    );
  }
}
