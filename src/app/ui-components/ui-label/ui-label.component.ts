import {Component, OnInit, Type} from '@angular/core';
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";
import {UiComponent} from "../../domain/ui_component";
import {v4 as uuid} from 'uuid';

@Component({
	selector: 'app-ui-label',
	templateUrl: './ui-label.component.html',
	styleUrls: ['./ui-label.component.scss']
})
export class UiLabelComponent implements OnInit, UiComponent<UiLabelComponent> {

	private properties: Property[];

	ngOnInit(): void {
		this.properties = [
			new Property("id", uuid(), UiTextBoxComponent),
			new Property("text", "The Great Labeler", UiTextBoxComponent),
			new Property("width", "50px", UiTextBoxComponent),
			new Property("margin", "5px", UiTextBoxComponent)
		];
	}

	getKind(): Type<UiLabelComponent> {
		return UiLabelComponent;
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
