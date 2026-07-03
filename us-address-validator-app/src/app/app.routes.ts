import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Validator } from './validator/validator';

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'validator',
        component: Validator
    }
];
