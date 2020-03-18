import {SafeHtml} from "@angular/platform-browser";
import {Properties} from "../../properties/domain/properties";

export class CanvasUiComponent {
	private readonly _uiComponentType: any;

	htmlContent: SafeHtml;
	properties: Properties;

	constructor(uiComponentType: any, properties: Properties) {
		this.properties = properties;
		this._uiComponentType = uiComponentType;
	}

	get id(): string {
		return this.properties.getValue('id');
	}

	get uiComponentType(): any {
		return this._uiComponentType;
	}

	get within(): string {
		let within = this.properties.getProperty("within").value;
		return "#" + (within ? within : "openSpaceContainer");
	}
}