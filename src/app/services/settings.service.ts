import { Injectable } from '@angular/core';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from './config.service';
import { map, Observable } from 'rxjs';
import { WebSearchSettings } from '../models/web-search-settings.model';

@Injectable({
  providedIn: 'root',
})
export class SettingsService {
  private urls: ProfikitUrls;

  constructor(private http: HttpClient, private configService: ConfigService) {
    this.urls = this.configService.getUrls();
  }

  getSettings(): Observable<WebSearchSettings> {
    return this.http.get(this.urls.getSettings).pipe(
      map((res) => {
        return res as WebSearchSettings;
      })
    );
  }
}
