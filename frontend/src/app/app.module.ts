import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { BtnAddClickComponent } from './btnaddclick/btnaddclick.component';
import { BtnAddBookingComponent } from './btnaddbooking/btnaddbooking.component';

@NgModule({
  declarations: [
    AppComponent,
    BtnAddClickComponent,
    BtnAddBookingComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
