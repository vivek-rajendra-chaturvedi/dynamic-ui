import {Type} from "@angular/core";
import {Properties} from "./properties";

export interface UiComponent<T> {
	getKind(): Type<T>;
	setValue(value: any);
	properties: Properties;
}