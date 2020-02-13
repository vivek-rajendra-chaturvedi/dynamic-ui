import {Component, OnInit, Type} from '@angular/core';
import {UiComponent} from "../../domain/ui_component";
import {Property} from "../../domain/property";
import {v4 as uuid} from 'uuid';

@Component({
	selector: 'app-ui-text-box',
	templateUrl: './ui-text-box.component.html',
	styleUrls: ['./ui-text-box.component.scss']
})
export class UiTextBoxComponent implements OnInit, UiComponent<UiTextBoxComponent> {

	private properties: Property[];
	value: any;

	ngOnInit(): void {
		this.properties = [
			new Property("id", uuid(), UiTextBoxComponent),
			new Property("values", "One,Two,Three", UiTextBoxComponent),
			new Property("width", "50px", UiTextBoxComponent),
			new Property("margin", "5px", UiTextBoxComponent)
		];
	}

	getKind(): Type<UiTextBoxComponent> {
		return UiTextBoxComponent;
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
		this.value = value;
	}

	private findProperty(name: string) {
		return this.properties.find(property => property.name === name);
	}

	applyCssProperties() {

	}

}
