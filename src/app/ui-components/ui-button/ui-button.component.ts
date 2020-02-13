import {Component, OnInit, Type} from '@angular/core';
import {UiComponent} from "../../domain/ui_component";
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";
import {v4 as uuid} from 'uuid';
import {CssProperty} from "../../domain/css_property";

@Component({
	selector: 'app-ui-button',
	templateUrl: './ui-button.component.html',
	styleUrls: ['./ui-button.component.scss']
})
export class UiButtonComponent implements OnInit, UiComponent<UiButtonComponent> {

	private properties: Property[];

	ngOnInit(): void {
		this.properties = [
			new Property("id", uuid(), UiTextBoxComponent),
			new Property("text", "Button!!", UiTextBoxComponent),
			new CssProperty("width", "50px", UiTextBoxComponent),
			new CssProperty("margin", "5px", UiTextBoxComponent)
		];
	}

	getKind(): Type<UiButtonComponent> {
		return UiButtonComponent;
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
		this.properties
			.filter(property => property instanceof CssProperty)
			.forEach(property => document.getElementById(this.getProperty('id')).style[property.name] = property.value);
	}
}
