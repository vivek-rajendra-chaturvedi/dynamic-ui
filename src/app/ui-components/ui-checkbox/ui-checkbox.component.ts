import {Component, OnInit} from '@angular/core';
import {UiComponent} from "../../domain/ui_component";
import {Property} from "../../domain/property";
import {v4 as uuid} from 'uuid';
import {Properties} from "../../domain/properties";

@Component({
	selector: 'ui-checkbox',
	templateUrl: './ui-checkbox.component.html',
	styleUrls: ['./ui-checkbox.component.scss']
})
export class UiCheckboxComponent implements OnInit, UiComponent<UiCheckboxComponent> {

	properties: Properties;

	ngOnInit(): void {
		this.properties = new Properties()
			.add(new Property("id", uuid()))
			.add(new Property("options", "Yes,No"))
			.append(Properties.DEFAULT());
	}
}
