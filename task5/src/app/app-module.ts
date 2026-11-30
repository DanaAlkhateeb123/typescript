import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { Productdetails } from './productdetails/productdetails';
import { NotFoundComponent } from './notfound/notfound';

@NgModule({
  declarations: [App, Home, Products, Categories, Productdetails, NotFoundComponent],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
