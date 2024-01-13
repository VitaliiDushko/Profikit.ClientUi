import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { TestCompComponent } from './components/test-comp/test-comp.component';
import { AuthGuard } from './auth/auth.guard';
import { GoodsGridComponent } from './components/goods-grid/goods-grid.component';
import { CompetitorsProductsListComponent } from './components/competitors-products-list/competitors-products-list.component';
//import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: 'landing', component: LandingPageComponent },
  { 
    path: 'products', 
    component: HomeComponent, 
    canActivate: [AuthGuard],
    children: [
      { path: 'all', component: GoodsGridComponent },
      { path: 'details/:id', component: CompetitorsProductsListComponent },
      // more child routes...
    ]  
  }, // Protect this route
  { path: '', redirectTo: '/products/all', pathMatch: 'full' },
  { path: '**', redirectTo: '/products/all' }
];