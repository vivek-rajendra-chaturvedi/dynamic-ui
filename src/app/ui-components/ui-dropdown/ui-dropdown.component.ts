import {Component, OnInit} from '@angular/core';
import {Property} from "../../domain/property";
import {UiComponent} from "../../domain/ui_component";
import {v4 as uuid} from 'uuid';
import {Properties} from "../../domain/properties";

@Component({
	selector: 'app-ui-dropdown',
	templateUrl: './ui-dropdown.component.html',
	styleUrls: ['./ui-dropdown.component.scss']
})
export class UiDropdownComponent implements OnInit, UiComponent<UiDropdownComponent> {

	properties: Properties;

	ngOnInit(): void {
		this.properties = new Properties()
			.add(new Property("id", uuid()))
			.add(new Property("values", "One,Two,Three"))
			.append(Properties.DEFAULT());
	}
}
