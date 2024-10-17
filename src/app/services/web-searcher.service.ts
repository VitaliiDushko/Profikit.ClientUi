import { Injectable } from '@angular/core';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from './config.service';
import { map, Observable } from 'rxjs';
import { WebSearchSettings } from '../models/web-search-settings.model';
import { StartWebSearchModel } from '../models/start-websearch.model';

@Injectable({
  providedIn: 'root',
})
export class WebSearcherService {
  private urls: ProfikitUrls;

  constructor(private http: HttpClient, private configService: ConfigService) {
    this.urls = this.configService.getUrls();
  }

  startWebSearch(model: StartWebSearchModel): Observable<boolean> {
    return this.http.post(`${this.urls.startWebSearch}`, model).pipe(
      map((res) => {
        console.log(res);
        return true;
      })
    );
  }
}
