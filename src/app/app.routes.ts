import { Routes } from '@angular/router';
import { BoiteListComponent } from './components/boite-list/boite-list.component';

export const routes: Routes = [
  { path: '', redirectTo: '/boites', pathMatch: 'full' },
  { path: 'boites', component: BoiteListComponent }
];