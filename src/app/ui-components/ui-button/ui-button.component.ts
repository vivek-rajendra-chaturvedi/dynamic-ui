import {Component, OnInit, Type} from '@angular/core';
import {UiComponent} from "../../domain/ui_component";
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";
import {v4 as uuid} from 'uuid';
import {Properties} from "../../domain/properties";

@Component({
	selector: 'app-ui-button',
	templateUrl: './ui-button.component.html',
	styleUrls: ['./ui-button.component.scss']
})
export class UiButtonComponent implements OnInit, UiComponent<UiButtonComponent> {

	properties: Properties;

	ngOnInit(): void {
		this.properties = new Properties()
			.add(new Property("id", uuid()))
			.add(new Property("text", "Button!!"))
			.append(Properties.DEFAULT());
	}

	getKind(): Type<UiButtonComponent> {
		return UiButtonComponent;
	}

	setValue(value: any) {
	}
}
