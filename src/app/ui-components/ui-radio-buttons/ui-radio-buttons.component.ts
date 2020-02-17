import {Component, OnInit, Type} from '@angular/core';
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";
import {UiComponent} from "../../domain/ui_component";
import {v4 as uuid} from 'uuid';
import {Properties} from "../../domain/properties";

@Component({
	selector: 'app-ui-radio-buttons',
	templateUrl: './ui-radio-buttons.component.html',
	styleUrls: ['./ui-radio-buttons.component.scss']
})
export class UiRadioButtonsComponent implements OnInit, UiComponent<UiRadioButtonsComponent> {

	properties: Properties;

	ngOnInit(): void {
		this.properties = new Properties()
			.add(new Property("id", uuid()))
			.add(new Property("options", "1,2,3"))
			.append(Properties.DEFAULT());
	}

	getKind(): Type<UiRadioButtonsComponent> {
		return UiRadioButtonsComponent;
	}

	setValue(value: any) {
	}
}
