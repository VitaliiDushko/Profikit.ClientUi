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
  { path: 'landing', component: LandingPageComponent },
  { path: 'products', redirectTo: '/products/all', pathMatch: 'full' },
  {
    path: 'products',
    component: HomeComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'all',
        component: GoodsGridComponent,
        data: { title: 'PRODUCTS' },
      },
      {
        path: 'details/:id',
        component: CompetitorsProductsListComponent,
        data: { title: 'PRODUCTS', id: ':id' },
      },
      // more child routes...
    ],
  }, // Protect this route
  {
    path: 'competitors',
    component: HomeComponent,
    children: [{ path: '', component: CompetitorsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'COMPETITORS' },
  },
  {
    path: 'analytics',
    component: HomeComponent,
    children: [{ path: '', component: AnalyticsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'ANALYTICS' },
  },
  {
    path: 'categories-brands',
    component: HomeComponent,
    children: [{ path: '', component: CategoriesBrandsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'CATEGORIES AND BRANDS' },
  },
  {
    path: 'support',
    component: HomeComponent,
    children: [{ path: '', component: SupportComponent }],
    canActivate: [AuthGuard],
    data: { title: 'SUPPORT' },
  },
  {
    path: 'my-stores',
    component: HomeComponent,
    children: [{ path: '', component: MyStoresComponent }],
    canActivate: [AuthGuard],
    data: { title: 'MY STORES' },
  },
  {
    path: 'settings',
    component: HomeComponent,
    children: [{ path: '', component: SettingsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'SETTINGS' },
  },
  { path: '', redirectTo: '/products/all', pathMatch: 'full' },
  { path: '**', redirectTo: '/products/all' },
];
