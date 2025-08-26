import { Routes } from '@angular/router';
import { Summarizer } from './summarizer/summarizer';

export const routes: Routes = [
     { path: '', component: Summarizer, pathMatch: 'full' }
];
