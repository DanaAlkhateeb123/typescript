import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FormsModule } from '@angular/forms';
import { HomeComponent } from './home.component';
import { ProductsComponent } from './products.component';
import { ProductDetailsComponent } from './product-details.component';
import { AddProductComponent } from './add-product.component';

@NgModule({
  declarations: [
    App, HomeComponent, ProductsComponent, ProductDetailsComponent, AddProductComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }
