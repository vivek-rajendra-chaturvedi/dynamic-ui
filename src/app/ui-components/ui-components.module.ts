import {NgModule} from '@angular/core';
import {UiButtonComponent} from './ui-button/ui-button.component';
import {DragDropModule} from "@angular/cdk/drag-drop";

@NgModule({
	declarations: [
		UiButtonComponent
	],
	imports: [
		DragDropModule,
	],
	providers: [],
})
export class UiComponentModule {
}
