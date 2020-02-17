import {Property} from "./property";
import {v4 as uuid} from 'uuid';

export class PropertyUiComponent {

	private readonly _id: string;
	private readonly _uiComponentType: any;
	private readonly _label: string;
	private _value: any;

	constructor(property: Property) {
		this._id = uuid();
		this._label = property.name;
		this._value = property.value;
		this._uiComponentType = property.uiComponentType;
	}

	get id(): string {
		return this._id;
	}

	get label(): string {
		return this._label;
	}

	get value(): any {
		return this._value;
	}

	set value(val: any) {
		this._value = val;
	}
}