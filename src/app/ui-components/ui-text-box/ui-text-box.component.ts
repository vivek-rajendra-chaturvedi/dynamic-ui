import {Component, OnInit} from '@angular/core';
import {UiComponent} from "../ui_component";
import {Properties} from "../../properties/domain/properties";
import {Property} from "../../properties/domain/property";
import {v4 as uuid} from 'uuid';

@Component({
	selector: 'app-ui-text-box',
	templateUrl: './ui-text-box.component.html',
	styleUrls: ['./ui-text-box.component.scss']
})
export class UiTextBoxComponent implements OnInit, UiComponent<UiTextBoxComponent> {

	properties: Properties;
	value: any;

	ngOnInit(): void {
		this.properties = new Properties()
			.add(new Property("id", uuid()))
			.add(new Property("options", "1,2,3"))
			.append(Properties.DEFAULT());
	}
}
