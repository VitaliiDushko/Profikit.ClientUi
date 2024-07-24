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

  updateCompetitor(
    competitorId: string,
    isSync: boolean,
    syncIntervalDays: number
  ): Observable<any> {
    return this.http
      .put(`${this.urls.updateCompetitor}/${competitorId}`, {
        isSync,
        syncIntervalDays,
      })
      .pipe(
        catchError((error: HttpErrorResponse) => {
          if (error.status === 404) {
            // Handle 404 Not Found
            console.error('404 Not Found', error.message);
            return throwError(() => new Error('Competitor not found'));
          } else if (error.status === 500) {
            // Handle 500 Internal Server Error
            console.error('500 Internal Server Error', error.message);
            return throwError(() => new Error('Internal server error'));
          } else {
            // Handle other errors
            console.error('An error occurred', error.message);
            return throwError(() => new Error('An error occurred'));
          }
        })
      );
  }

  removeCompetitor(competitorId: string): Observable<any> {
    return this.http
      .delete(`${this.urls.removeCompetitor}/${competitorId}`)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          if (error.status === 404) {
            // Handle 404 Not Found
            console.error('404 Not Found', error.message);
            return throwError(() => new Error('Competitor not found'));
          } else if (error.status === 500) {
            // Handle 500 Internal Server Error
            console.error('500 Internal Server Error', error.message);
            return throwError(() => new Error('Internal server error'));
          } else {
            // Handle other errors
            console.error('An error occurred', error.message);
            return throwError(() => new Error('An error occurred'));
          }
        })
      );
  }
}
