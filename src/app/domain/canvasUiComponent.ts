import {SafeHtml} from "@angular/platform-browser";
import {Property} from "./property";

export class CanvasUiComponent {
	private readonly _uiComponentType: any;

	htmlContent: SafeHtml;
	properties: Property[];

	constructor(uiComponentType: any, properties: Property[]) {
		this.properties = properties;
		this._uiComponentType = uiComponentType;
	}

	get id(): string {
		return this.properties.find(property => property.name == 'id').value;
	}

	get uiComponentType(): any {
		return this._uiComponentType;
	}
}