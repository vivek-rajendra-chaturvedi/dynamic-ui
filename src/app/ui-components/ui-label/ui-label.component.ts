import {Component, OnInit, Type} from '@angular/core';
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";
import {UiComponent} from "../../domain/ui_component";
import {v4 as uuid} from 'uuid';
import {CssProperty} from "../../domain/css_property";
import {Properties} from "../../domain/properties";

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

	getKind(): Type<UiLabelComponent> {
		return UiLabelComponent;
	}

	setValue(value: any) {
	}
}
