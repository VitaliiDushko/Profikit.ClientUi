import { Injectable, inject } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter, map, mergeMap, switchMap, tap } from 'rxjs/operators';
import { combineLatest } from 'rxjs';
import { AppStateStore } from '../store/app-state.store';
import { GoodsStore } from '../store/goods.store';

@Injectable({
  providedIn: 'root',
})
export class PageInfoService {
  private readonly store = inject(AppStateStore);
  private readonly goodsStore = inject(GoodsStore);

  constructor(private router: Router, private activatedRoute: ActivatedRoute) {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        map(() => this.activatedRoute),
        map((route) => {
          while (route.firstChild) {
            route = route.firstChild;
          }
          return route;
        }),
        filter((route) => route.outlet === 'primary'),
        switchMap((route) => combineLatest([route.data, route.paramMap])),
        map(([data, params]) => {
          const title = data['title'];
          const id = params.get('id');
          const path = this.router.url;
          return { title, id, path };
        })
      )
      .subscribe(({ title, id, path }) => {
        // Use id if it's available
        if (id) {
          this.store.updateCurrentPage(`${title}`, path);
        } else {
          this.store.updateCurrentPage(title, path);
        }
      });
  }

  updateSubtitle(subtitle: string) {
    this.store.updateSubtitle(subtitle);
  }
}
