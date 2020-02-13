import {Component, OnInit, Type} from '@angular/core';
import {UiComponent} from "../../domain/ui_component";
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";
import {v4 as uuid} from 'uuid';

@Component({
	selector: 'ui-checkbox',
	templateUrl: './ui-checkbox.component.html',
	styleUrls: ['./ui-checkbox.component.scss']
})
export class UiCheckboxComponent implements OnInit, UiComponent<UiCheckboxComponent> {

	private properties: Property[];

	ngOnInit(): void {
		this.properties = [
			new Property("id", uuid(), UiTextBoxComponent),
			new Property("options", "Yes,No", UiTextBoxComponent),
			new Property("width", "50px", UiTextBoxComponent),
			new Property("margin", "5px", UiTextBoxComponent)
		];
	}

	getKind(): Type<UiCheckboxComponent> {
		return UiCheckboxComponent;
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
