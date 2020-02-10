import {Type} from "@angular/core";
import {UiComponent} from "./ui_component";

export class Property {

	text: string;
	uiComponentType: Type<UiComponent<any>>;

	constructor(text: string, uiComponentType: Type<UiComponent<any>>) {
		this.text = text;
		this.uiComponentType = uiComponentType;
	}
}