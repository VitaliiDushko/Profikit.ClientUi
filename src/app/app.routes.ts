import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { TestCompComponent } from './components/test-comp/test-comp.component';
import { AuthGuard } from './auth/auth.guard';
import { GoodsGridComponent } from './components/goods-grid/goods-grid.component';
import { CompetitorsProductsListComponent } from './components/competitors-products-list/competitors-products-list.component';
import { CompetitorsComponent } from './components/competitors/competitors.component';
import { AnalyticsComponent } from './components/analytics/analytics.component';
import { CategoriesBrandsComponent } from './components/categories-brands/categories-brands.component';
import { AchievementsComponent } from './components/achievements/achievements.component';
import { SettingsComponent } from './components/settings/settings.component';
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
        data: { title: 'Products' },
      },
      {
        path: 'details/:id',
        component: CompetitorsProductsListComponent,
        data: { title: 'Products', id: ':id' },
      },
      // more child routes...
    ],
  }, // Protect this route
  {
    path: 'competitors',
    component: HomeComponent,
    children: [{ path: '', component: CompetitorsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'Competitors' },
  },
  {
    path: 'analytics',
    component: HomeComponent,
    children: [{ path: '', component: AnalyticsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'Analytics' },
  },
  {
    path: 'categories-brands',
    component: HomeComponent,
    children: [{ path: '', component: CategoriesBrandsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'Categories and Brands' },
  },
  {
    path: 'achievements',
    component: HomeComponent,
    children: [{ path: '', component: AchievementsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'Achievements' },
  },
  {
    path: 'settings',
    component: HomeComponent,
    children: [{ path: '', component: SettingsComponent }],
    canActivate: [AuthGuard],
    data: { title: 'Settings' },
  },
  { path: '', redirectTo: '/products/all', pathMatch: 'full' },
  { path: '**', redirectTo: '/products/all' },
];
