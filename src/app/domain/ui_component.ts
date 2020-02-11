import {Property} from "./property";
import {Type} from "@angular/core";

export interface UiComponent<T> {
	setId(id: number);
	getProperties(): Property[];
	getKind(): Type<T>;
	getValue(): any;
}