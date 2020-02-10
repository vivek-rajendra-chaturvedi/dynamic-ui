import {Property} from "./property";
import {Type} from "@angular/core";

export interface UiComponent<T> {
	getProperties(): Property<any>[]
	getKind(): Type<T>
}