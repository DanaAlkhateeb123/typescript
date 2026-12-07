import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from './components/header.component';
import { FooterComponent } from './components/footer.component';
import { ProductListComponent } from './components/product-list.component';
import { ProductDetailsComponent } from './components/product-details.component';
import { OffersComponent } from './components/offers.component';
import { ShoppingCartComponent } from './components/shopping-cart.component';
import { CheckoutComponent } from './components/checkout.component';
import { OrderConfirmationComponent } from './components/order-confirmation.component';
import { ProductManagementComponent } from './components/product-management.component';

@NgModule({
  declarations: [
    App,
    HeaderComponent,
    FooterComponent,
    ProductListComponent,
    ProductDetailsComponent,
    OffersComponent,
    ShoppingCartComponent,
    CheckoutComponent,
    OrderConfirmationComponent,
    ProductManagementComponent,
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}
