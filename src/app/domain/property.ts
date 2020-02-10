import {Type} from "@angular/core";

export class Property<T> {

	text: string;
	uiComponentType: Type<T>;

	constructor(text: string) {
		this.text = text;
	}
}