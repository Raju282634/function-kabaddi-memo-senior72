import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TestComponent } from './Components/test/test.component';
import { PlayerDetailsComponent } from './Components/player-details/player-details.component';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { QRCodeModule } from 'angularx-qrcode';
import { AadharFormatPipe } from '../app/Pipes/aadhar-format.pipe';

@NgModule({
  declarations: [
    AppComponent,
    TestComponent,
    PlayerDetailsComponent,
    AadharFormatPipe
  ],
  imports: [
    BrowserModule, HttpClientModule, FormsModule, RouterOutlet, CommonModule, QRCodeModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
