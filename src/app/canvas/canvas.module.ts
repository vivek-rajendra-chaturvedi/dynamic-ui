import {NgModule} from '@angular/core';
import {CanvasComponent} from "./canvas.component";
import {MatFormFieldModule} from "@angular/material/form-field";
import {CommonModule} from "@angular/common";
import {DragDropModule} from "@angular/cdk/drag-drop";
import {PropertiesDialogComponent} from './properties-dialog/properties-dialog.component';
import {MatDialogModule} from "@angular/material/dialog";
import {MatInputModule} from "@angular/material/input";
import {MatButtonModule} from "@angular/material/button";
import {FormsModule} from "@angular/forms";

@NgModule({
	declarations: [
		CanvasComponent,
		PropertiesDialogComponent
	],
	imports: [
		MatFormFieldModule,
		CommonModule,
		DragDropModule,
		MatDialogModule,
		MatInputModule,
		MatButtonModule,
		FormsModule
	],
	providers: [],
	exports: [
		CanvasComponent
	]
})
export class CanvasModule {
}
