import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { mapBrands } from './mapper.functions';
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
    return this.http.get(this.urls.getBrands).pipe(
      map((res) => {
        return mapBrands(res);
      })
    );
  }

}