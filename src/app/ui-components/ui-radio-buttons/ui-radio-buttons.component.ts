import {Component, OnInit} from '@angular/core';
import {Property} from "../../properties/domain/property";
import {UiComponent} from "../ui_component";
import {v4 as uuid} from 'uuid';
import {Properties} from "../../properties/domain/properties";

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
}
