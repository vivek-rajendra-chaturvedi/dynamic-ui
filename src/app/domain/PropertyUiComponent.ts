import {SafeHtml} from "@angular/platform-browser";
import {Property} from "./property";
import { v4 as uuid } from 'uuid';

export class PropertyUiComponent {

	private readonly _id: string;
	private readonly _uiComponentType: any;
	private readonly _label: string;
	private _htmlContent: SafeHtml;

	constructor(property: Property) {
		this._id = uuid();
		this._label = property.text;
		this._uiComponentType = property.uiComponentType;
	}

	get id(): string {
		return this._id;
	}

	get label(): string {
		return this._label;
	}

	get uiComponentType(): any {
		return this._uiComponentType;
	}

	get htmlContent(): SafeHtml {
		return this._htmlContent;
	}

	set htmlContent(value: SafeHtml) {
		this._htmlContent = value;
	}
}