import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LandingPageComponent } from './components/landing-page/landing-page.component';
import { TestCompComponent } from './components/test-comp/test-comp.component';
import { AuthGuard } from './auth/auth.guard';
//import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: 'landing', component: LandingPageComponent },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] }, // Protect this route
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: '**', redirectTo: '/home' }
];