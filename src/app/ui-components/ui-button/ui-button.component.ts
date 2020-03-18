import {Component, OnInit} from '@angular/core';
import {UiComponent} from "../ui_component";
import {Property} from "../../properties/domain/property";
import {v4 as uuid} from 'uuid';
import {Properties} from "../../properties/domain/properties";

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
}
