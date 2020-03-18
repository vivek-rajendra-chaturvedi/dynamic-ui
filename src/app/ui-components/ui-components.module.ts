import {NgModule} from '@angular/core';
import {UiButtonComponent} from './ui-button/ui-button.component';
import {UiTextBoxComponent} from "./ui-text-box/ui-text-box.component";
import {UiLabelComponent} from './ui-label/ui-label.component';
import {UiDropdownComponent} from './ui-dropdown/ui-dropdown.component';
import {UiRadioButtonsComponent} from './ui-radio-buttons/ui-radio-buttons.component';
import {UiCheckboxComponent} from './ui-checkbox/ui-checkbox.component';
import {MatRadioModule} from "@angular/material/radio";
import {MatSelectModule} from "@angular/material/select";
import {MatCheckboxModule} from "@angular/material/checkbox";
import {CommonModule} from "@angular/common";
import {FormsModule} from "@angular/forms";
import {UiDivComponent} from "./ui-div/ui-div.component";

@NgModule({
	declarations: [
		UiButtonComponent,
		UiTextBoxComponent,
		UiLabelComponent,
		UiDropdownComponent,
		UiRadioButtonsComponent,
		UiCheckboxComponent,
		UiDivComponent,
	],
	imports: [
		MatRadioModule,
		MatSelectModule,
		MatCheckboxModule,
		CommonModule,
		FormsModule
	],
	providers: [],
})
export class UiComponentModule {
}
