import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { ProfikitStore } from '../models/store.model';

@Injectable({
  providedIn: 'root',
})
export class StoresService {
  private urls: ProfikitUrls;

  constructor(private http: HttpClient, private configService: ConfigService) {
    this.urls = configService.getUrls();
  }

  getStores(): Observable<ProfikitStore[]> {
    return this.http.get(`${this.urls.getStores}`).pipe(
      map((res) => {
        (res as ProfikitStore[]).forEach((store) => {
          if (store.lastCheck) {
            store.lastCheck = new Date(store.lastCheck);
          }
          if (store.lastChanges) {
            store.lastChanges = new Date(store.lastChanges);
          }
        });
        return res as ProfikitStore[];
      })
    );
  }
}
