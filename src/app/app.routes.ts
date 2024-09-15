import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { AuthGuard } from './auth/auth.guard';
import { GoodsGridComponent } from './components/goods-grid/goods-grid.component';
import { CompetitorsProductsListComponent } from './components/competitors-products-list/competitors-products-list.component';
import { CompetitorsComponent } from './components/competitors/competitors.component';
import { AnalyticsComponent } from './components/analytics/analytics.component';
import { CategoriesBrandsComponent } from './components/categories-brands/categories-brands.component';
import { SettingsComponent } from './components/settings/settings.component';
import { SupportComponent } from './components/support/support.component';
import { MyStoresComponent } from './components/my-stores/my-stores.component';
//import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: 'products', redirectTo: '/products/all', pathMatch: 'full' },
  {
    path: 'products',
    component: HomeComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'all',
        component: GoodsGridComponent,
        data: { title: 'PAGES.PRODUCTS.TITLE' },
      },
      {
        path: 'details/:id',
        component: CompetitorsProductsListComponent,
        data: { title: 'PAGES.PRODUCTS.TITLE', id: ':id' },
      },
      // more child routes...
    ],
  }, // Protect this route
  {
    path: 'competitors',
    component: HomeComponent,
    children: [{ path: '', component: CompetitorsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'PAGES.COMPETITORS.TITLE' },
  },
  {
    path: 'analytics',
    component: HomeComponent,
    children: [{ path: '', component: AnalyticsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'PAGES.ANALYTICS.TITLE' },
  },
  {
    path: 'categories-brands',
    component: HomeComponent,
    children: [{ path: '', component: CategoriesBrandsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'PAGES.CATEGORIES_BRANDS.TITLE' },
  },
  {
    path: 'support',
    component: HomeComponent,
    children: [{ path: '', component: SupportComponent }],
    canActivate: [AuthGuard],
    data: { title: 'PAGES.SUPPORT.TITLE' },
  },
  {
    path: 'my-stores',
    component: HomeComponent,
    children: [{ path: '', component: MyStoresComponent }],
    canActivate: [AuthGuard],
    data: { title: 'PAGES.MY_STORES.TITLE' },
  },
  {
    path: 'settings',
    component: HomeComponent,
    children: [{ path: '', component: SettingsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'PAGES.SETTINGS.TITLE' },
  },
  { path: '', redirectTo: '/products/all', pathMatch: 'full' },
  { path: '**', redirectTo: '/products/all' },
];
