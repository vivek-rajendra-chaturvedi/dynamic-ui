import {Property} from "./property";
import {ComponentType} from "@angular/cdk/overlay";

export interface UiComponent {
	getProperties(): Property[]
	getKind(): ComponentType<UiComponent>
}