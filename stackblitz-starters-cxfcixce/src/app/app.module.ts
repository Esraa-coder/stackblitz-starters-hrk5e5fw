import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SignupFormComponent } from './pages/signup-form/signup-form.component';
import { MemberDisplayComponent } from './pages/member-display/member-display.component';

@NgModule({
  declarations: [
    AppComponent,
    SignupFormComponent,
    MemberDisplayComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
