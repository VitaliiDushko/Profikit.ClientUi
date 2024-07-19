import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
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

  updateStore(
    storeId: string,
    isSync: boolean,
    syncIntervalDays: number
  ): Observable<any> {
    return this.http
      .put(`${this.urls.removeMyStore}/${storeId}`, {
        isSync,
        syncIntervalDays,
      })
      .pipe(
        catchError((error: HttpErrorResponse) => {
          if (error.status === 404) {
            // Handle 404 Not Found
            console.error('404 Not Found', error.message);
            return throwError(() => new Error('Store not found'));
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

  removeStore(storeId: string): Observable<any> {
    return this.http.delete(`${this.urls.removeMyStore}/${storeId}`).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 404) {
          // Handle 404 Not Found
          console.error('404 Not Found', error.message);
          return throwError(() => new Error('Store not found'));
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
