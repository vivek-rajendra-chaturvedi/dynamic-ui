import {SafeHtml} from "@angular/platform-browser";

export class CanvasUiComponent {
	private readonly _id: number;
	private readonly _uiComponentType: any;

	htmlContent: SafeHtml;
	data: any;

	constructor(uiComponentType: any) {
		this._id = new Date().getMilliseconds();
		this._uiComponentType = uiComponentType;
	}

	get id(): number {
		return this._id;
	}

	get uiComponentType(): any {
		return this._uiComponentType;
	}
}