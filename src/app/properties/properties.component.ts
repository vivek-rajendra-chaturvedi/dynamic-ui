import {Component, EventEmitter, Inject, Input, Output, ViewChild, ViewContainerRef} from '@angular/core';
import {HtmlService} from "../services/HtmlService";
import {PropertyUiComponent} from "./domain/PropertyUiComponent";
import {HelperProperty, Property} from "./domain/property";
import {CanvasUiComponent} from "../canvas/domain/canvasUiComponent";

@Component({
	selector: 'ui-component-properties',
	templateUrl: './properties.component.html',
	styleUrls: ['./properties.component.scss']
})
export class PropertiesComponent {

	fields: PropertyUiComponent[] = [];

	@ViewChild('propertiesFormContainer') viewContainerRef: ViewContainerRef;

	@Input() set uiComponent(component: CanvasUiComponent) {
		if (component) {
			this.fields = component.properties.getProperties()
				.filter(property => !(property instanceof HelperProperty))
				.map(property => new PropertyUiComponent(property));
		}
	}
	@Output() onPropertyChange: EventEmitter<Property> = new EventEmitter<Property>();

	constructor(@Inject(HtmlService) public htmlService) {
	}

	onCompletion(field: PropertyUiComponent) {
		this.onPropertyChange.emit(field.property);
	}
}
