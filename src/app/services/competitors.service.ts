import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { CompetitorStore } from '../models/competitor.model';

@Injectable({
  providedIn: 'root',
})
export class CompetitorsService {
  private urls: ProfikitUrls;

  constructor(private http: HttpClient, private configService: ConfigService) {
    this.urls = configService.getUrls();
  }

  getCompetitors(): Observable<CompetitorStore[]> {
    return this.http.get(`${this.urls.getCompetitors}`).pipe(
      map((res) => {
        (res as CompetitorStore[]).forEach((store) => {
          if (store.lastCheck) {
            store.lastCheck = new Date(store.lastCheck);
          }
          if (store.lastChanges) {
            store.lastChanges = new Date(store.lastChanges);
          }
        });
        return res as CompetitorStore[];
      })
    );
  }
}
