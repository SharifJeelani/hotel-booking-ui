import { Routes } from '@angular/router';
import { AppLayout } from './app/layout/component/app.layout';
import { Dashboard } from './app/pages/dashboard/dashboard';
import { Landing } from './app/pages/landing/landing';
// import { FeedbackForm } from './app/pages/feedback/feedback-form';
import { Notfound } from './app/pages/notfound/notfound';
import { RouteGuardService } from './app/services/route-guard.service';
import { RoomsComponent } from './app/pages/rooms/rooms.component';

export const appRoutes: Routes = [
  { path: 'landing', component: Landing },
  // { path: 'feedback', component: FeedbackForm },
  { path: 'notfound', component: Notfound },
  { path: 'auth', loadChildren: () => import('./app/pages/auth/auth.routes') },

  {
    path: 'app',
    component: AppLayout,
    children: [
      {
        path: 'dashboard',
        component: Dashboard,
        canActivate: [RouteGuardService],
        data: { expectedRole: ['admin'] }
      },
    ]
  },
  {
    path: 'app',
    component: AppLayout,
    children: [
      {
        path: 'rooms',
        component: RoomsComponent,
        canActivate: [RouteGuardService],
        data: { expectedRole: ['admin'] }
      },
    ]
  },
  {
    path: 'booking-results',
    loadComponent: () => import('./app/pages/public-pages/booking-results/booking-results.component')
      .then(m => m.BookingResultsComponent)
  },

  { path: '', redirectTo: '/landing', pathMatch: 'full' },
  { path: '**', redirectTo: '/notfound' }
];


