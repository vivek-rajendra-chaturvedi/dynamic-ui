import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { CanvasComponent } from './canvas/canvas.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {DragDropModule} from '@angular/cdk/drag-drop';
import {AppComponent} from "./app.component";
import { ToolbarComponent } from './toolbar/toolbar.component';
import {UiComponentModule} from "./ui-components/ui-components.module";

@NgModule({
  declarations: [
    AppComponent,
    CanvasComponent,
    ToolbarComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    DragDropModule,
    UiComponentModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
