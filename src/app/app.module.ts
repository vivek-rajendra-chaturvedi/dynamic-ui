import {BrowserModule} from '@angular/platform-browser';
import {NgModule} from '@angular/core';

import {AppRoutingModule} from './app-routing.module';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations';
import {DragDropModule} from '@angular/cdk/drag-drop';
import {AppComponent} from "./app.component";
import {ToolbarComponent} from './toolbar/toolbar.component';
import {UiComponentModule} from "./ui-components/ui-components.module";
import {MatDividerModule} from "@angular/material/divider";
import {CanvasModule} from "./canvas/canvas.module";
import {HtmlService} from "./services/HtmlService";

@NgModule({
  declarations: [
    AppComponent,
    ToolbarComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    DragDropModule,
    UiComponentModule,
    MatDividerModule,
    CanvasModule
  ],
  providers: [HtmlService],
  bootstrap: [AppComponent]
})
export class AppModule { }
