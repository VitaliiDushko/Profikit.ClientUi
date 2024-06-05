import { Injectable, effect, inject } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
} from '@angular/common/http';
import { Observable, ReplaySubject, map, mergeMap, switchMap } from 'rxjs';
import { AuthService } from './auth.service';
import { UserStore } from '../store/user.store';
import { environment } from '../../environments/environment';

@Injectable()
export class AuthInterceptorService implements HttpInterceptor {
  private authService = inject(AuthService);
  private userStore = inject(UserStore);
  private profileId = this.userStore.selectedProfileId;
  private profileIdSubject = new ReplaySubject<string>(1);
  private readonly urlsThatDontNeedProfileId = [
    environment.urls.getUserProfiles,
  ];
  constructor() {
    effect(() => {
      const profId = this.profileId();
      if (profId) {
        this.profileIdSubject.next(profId);
      }
    });
  }

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    if (this.urlsThatDontNeedProfileId.includes(req.url)) {
      return this.authService.getTokenObservable().pipe(
        switchMap((token) => {
          const authReq = req.clone({
            headers: req.headers.set('Authorization', `Bearer ${token}`),
          });
          return next.handle(authReq);
        })
      );
    } else {
      return this.profileIdSubject.pipe(
        switchMap((profId) => {
          return this.authService.getTokenObservable().pipe(
            switchMap((token) => {
              const authReq = req.clone({
                headers: req.headers
                  .set('Authorization', `Bearer ${token}`)
                  .set('X-Profile-Id', profId),
              });
              return next.handle(authReq);
            })
          );
        })
      );
    }
  }
}
