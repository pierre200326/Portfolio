import { Routes } from '@angular/router';
import { Hero } from './hero/hero';
import { Projects } from './projects/projects';
import { Experience } from './experience/experience';
import { Mobility } from './mobility/mobility';

export const routes: Routes = [
    { path: 'mobilite', component: Mobility },
    { path: 'projects', component: Projects },
    { path: 'experience', component: Experience },
    { path: 'hero', component: Hero },
    { path: '**', component: Hero }
];
