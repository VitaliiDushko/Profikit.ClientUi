import { Injectable, effect, inject } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
} from '@angular/common/http';
import {
  Observable,
  ReplaySubject,
  filter,
  finalize,
  map,
  mergeMap,
  switchMap,
} from 'rxjs';
import { AuthService } from './auth.service';
import { UserStore } from '../store/user.store';
import { environment } from '../../environments/environment';

@Injectable()
export class AuthInterceptorService implements HttpInterceptor {
  private authService = inject(AuthService);
  private userStore = inject(UserStore);
  private profileId = this.userStore.selectedProfileId;
  private readonly urlsThatDontNeedProfileId = [
    environment.urls.getUserProfiles,
    environment.urls.getUserTariff,
    environment.urls.assignInitialTariff,
  ];
  constructor() {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    console.log('intercepting');
    const urlWithoutParams = req.url.split('?')[0];
    debugger;
    if (
      urlWithoutParams.includes('assets/i18n') ||
      this.urlsThatDontNeedProfileId.includes(urlWithoutParams)
    ) {
      console.log('no profile id needed');
      return this.authService.getTokenObservable().pipe(
        switchMap((token) => {
          const authReq = req.clone({
            headers: req.headers.set('Authorization', `Bearer ${token}`),
          });
          return next.handle(authReq);
        })
      );
    } else {
      const currentProfile = this.profileId();
      if (currentProfile) {
        return this.authService.getTokenObservable().pipe(
          switchMap((token) => {
            const authReq = req.clone({
              headers: req.headers
                .set('Authorization', `Bearer ${token}`)
                .set('X-Profile-Id', currentProfile),
            });
            return next.handle(authReq);
          })
        );
      } else {
        throw new Error('No profile id found');
      }
    }
  }
}
