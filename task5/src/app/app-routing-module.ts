import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Productdetails } from './productdetails/productdetails';
import { Categories } from './categories/categories';
import { NotFoundComponent } from './notfound/notfound';

const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'products', component: Products },
  { path: 'products/:id', component: Productdetails },
  { path: 'categories', component: Categories },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '**', component: NotFoundComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
