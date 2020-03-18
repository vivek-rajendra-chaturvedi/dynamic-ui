import {Component, OnInit} from '@angular/core';
import {UiComponent} from "../ui_component";
import {CssProperty, DragProperty, HelperProperty, Property} from "../../properties/domain/property";
import {v4 as uuid} from 'uuid';
import {Properties} from "../../properties/domain/properties";

@Component({
	selector: 'app-ui-div',
	templateUrl: './ui-div.component.html',
	styleUrls: ['./ui-div.component.scss']
})
export class UiDivComponent implements OnInit, UiComponent<UiDivComponent> {

	properties: Properties;

	ngOnInit(): void {
		this.properties = new Properties()
			.add(new Property("id", uuid()))
			.add(new CssProperty("height", "300px"))
			.add(new CssProperty("width", "500px"))
			.add(new CssProperty("margin", "5px"))
			.add(new CssProperty("padding", "5px"))
			.add(new CssProperty("background-color", ""))
			.add(new DragProperty("within"))
			.add(new HelperProperty("border-style", "dashed"))
			.add(new HelperProperty("border-width", "1px"))
			.add(new HelperProperty("border-color", "#ccc"));
	}
}
