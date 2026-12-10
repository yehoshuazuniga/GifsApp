import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'dashboard',
        loadComponent: () => import('./gifs/pages/dashboard-page/dashboard-page.component'),
        //.then(c=>c.DashboardPageComponent)
        children: [
            {
                path: 'trending',
                loadComponent: () => import('./gifs/pages/trending-page.component/trending-page.component')
                //.then(c=>c.DashboardPageComponent)
            },
            {
                path: 'search',
                loadComponent: () => import('./gifs/pages/search-page.component/search-page.component')
                //.then(c=>c.DashboardPageComponent)
            },
            {
                path: 'history/:query',
                loadComponent: () => import('./gifs/pages/gif-history.component/gif-history.component')
                //.then(c=>c.DashboardPageComponent)
            },
            {
                path: '**',
                redirectTo: 'trending'
            }
        ]
    },

    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
