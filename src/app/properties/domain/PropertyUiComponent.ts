import {Property} from "./property";
import {v4 as uuid} from 'uuid';

export class PropertyUiComponent {

	private readonly _id: string;

	constructor(public property: Property) {
		this._id = uuid();
	}

	get id(): string {
		return this._id;
	}

	get label(): string {
		return this.property.name;
	}

	get value(): any {
		return this.property.value;
	}

	set value(val: any) {
		this.property.value = val;
	}
}