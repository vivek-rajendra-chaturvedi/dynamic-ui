import {Property} from "./property";
import {Type} from "@angular/core";

export interface UiComponent<T> {
	getProperty(name: string): string;
	setProperty(name: string, value: any);
	getProperties(): Property[];
	getKind(): Type<T>;
	setValue(value: any);
	applyCssProperties();
}