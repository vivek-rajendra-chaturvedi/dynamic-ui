import {Component, OnInit, Type} from '@angular/core';
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";
import {UiComponent} from "../../domain/ui_component";
import {v4 as uuid} from 'uuid';

@Component({
	selector: 'app-ui-radio-buttons',
	templateUrl: './ui-radio-buttons.component.html',
	styleUrls: ['./ui-radio-buttons.component.scss']
})
export class UiRadioButtonsComponent implements OnInit, UiComponent<UiRadioButtonsComponent> {

	private properties: Property[];

	ngOnInit(): void {
		this.properties = [
			new Property("id", uuid(), UiTextBoxComponent),
			new Property("options", "1,2,3", UiTextBoxComponent),
			new Property("width", "50px", UiTextBoxComponent),
			new Property("margin", "5px", UiTextBoxComponent)
		];
	}

	getKind(): Type<UiRadioButtonsComponent> {
		return UiRadioButtonsComponent;
	}

	getProperties(): Property[] {
		return this.properties;
	}

	getProperty(name: string) {
		return this.findProperty(name).value;
	}

	setProperty(name: string, value: any) {
		this.findProperty(name).value = value;
	}

	setValue(value: any) {
	}

	private findProperty(name: string) {
		return this.properties.find(property => property.name === name);
	}

	applyCssProperties() {

	}

}
