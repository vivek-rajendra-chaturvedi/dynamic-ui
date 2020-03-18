import {Component, OnInit} from '@angular/core';
import {Property} from "../../properties/domain/property";
import {UiComponent} from "../ui_component";
import {v4 as uuid} from 'uuid';
import {Properties} from "../../properties/domain/properties";

@Component({
	selector: 'app-ui-label',
	templateUrl: './ui-label.component.html',
	styleUrls: ['./ui-label.component.scss']
})
export class UiLabelComponent implements OnInit, UiComponent<UiLabelComponent> {

	properties: Properties;

	ngOnInit(): void {
		this.properties = new Properties()
			.add(new Property("id", uuid()))
			.add(new Property("text", "The Great Labeler"))
			.append(Properties.DEFAULT());
	}
}
