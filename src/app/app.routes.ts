import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { NavbarComponent } from './components/navbar/navbar';
import { StudentFormComponent } from './components/student-form/student-form';

export const routes: Routes = [
 {path:'',component:HomeComponent},
 {path:'navbar',component:NavbarComponent},
 {path:'student-form',component:StudentFormComponent},
];
