import { Routes } from '@angular/router';
import { Users } from './users/users';
import { Post } from './post/post';
import { Login } from './login/login';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'users', component: Users , canActivate: [authGuard] },
    { path: 'post', component: Post, canActivate: [authGuard] },
    { path: '**', redirectTo: 'login' }  
];
