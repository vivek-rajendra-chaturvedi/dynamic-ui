import {UiComponent} from "./ui_component";

export class Property {

	text: string;
	uiComponent: UiComponent;

	constructor(text: string, uiComponent: any) {
		this.text = text;
		this.uiComponent = uiComponent;
	}
}