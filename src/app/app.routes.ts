import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path: 'header',
        loadComponent: () => 
            import('./dragonBall/pages/header-page/header-page.component'),
    
        children: [
            {
        path: 'personajes',
        loadComponent: () => 
            import('./dragonBall/pages/personajes-page/personajes-page.component')
        },

        {
        path: 'planetas',
        loadComponent: () => 
            import('./dragonBall/pages/planetas-pages/planetas-pages.component')
        },

        {
                path: '**',
                redirectTo: 'personajes',
            },
        ],

    },


    {
        path: '**',
        redirectTo: 'header',
    },


];
