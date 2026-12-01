
import { Routes } from '@angular/router';

import {
  acceptedTermsGuard
} from './features/authentication/guards/accepted-terms.guard';


export const routes: Routes = [
  {
    path: '',

    loadComponent: () =>
      import(
        './layouts/public-layout/public-layout'
        ).then(
        component =>
          component.PublicLayout
      ),
    children: [

      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'login'
      },
      {
        path: '',
        loadChildren: () =>
          import(
            './features/authentication/authentication.routes'
            ).then(
            routes =>
              routes.AUTHENTICATION_ROUTES
          )
      }
    ]
  },
  // {
  //   path: '',
  //   loadComponent: () =>
  //     import('./layouts/menu-layout/menu-layout.component')
  //       .then(m => m.MenuLayoutComponent),
  //   children: [
  //   ]
  // },
  // {
  //   path: '',
  //   loadComponent: () =>
  //     import('./layouts/project-layout/project-layout.component')
  //       .then(m => m.ProjectLayoutComponent),
  //   children: [
  //   ]
  // }
];
