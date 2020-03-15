import {Component, Inject, ViewChild, ViewContainerRef} from '@angular/core';
import {SafeHtml} from '@angular/platform-browser';
import {HtmlService} from "../services/HtmlService";
import {CanvasUiComponent} from "../domain/canvasUiComponent";
import {CssProperty} from "../domain/css_property";
import {Properties} from "../domain/properties";
import {Property} from "../domain/property";

@Component({
	selector: 'open-space',
	templateUrl: './canvas.component.html',
	styleUrls: ['./canvas.component.scss']
})
export class CanvasComponent {

	@ViewChild('openSpaceContainer', {read: ViewContainerRef}) viewContainerRef: ViewContainerRef;

	canvasUiComponents: CanvasUiComponent[] = [];
	selectedUiComponent: CanvasUiComponent;

	private htmlService: HtmlService;

	constructor(@Inject(HtmlService) htmlService) {
		this.htmlService = htmlService;
	}

	addUiComponent(uiComponent: any) {
		let fieldComponentRef = this.htmlService.createUiComponentRef(uiComponent, this.viewContainerRef);

		let canvasUiComponent = new CanvasUiComponent(uiComponent, fieldComponentRef.instance.properties);

		this.renderUiComponent(canvasUiComponent);

		this.canvasUiComponents.push(canvasUiComponent);
	}

	generateHtml(): SafeHtml {
		return this.htmlService.getHtmlForElement(this.viewContainerRef.element.nativeElement);
	}

	onUiComponentClick(event: Event, uiComponentId: string) {
		event.preventDefault();
		this.selectedUiComponent = this.canvasUiComponents.find(uiComponent => uiComponent.id === uiComponentId);
	}

	onUiComponentPropertyChange(property: Property) {
		this.selectedUiComponent.properties.append(new Properties().add(property));
		this.renderUiComponent(this.selectedUiComponent);
	}

	private renderUiComponent(canvasUiComponent: CanvasUiComponent) {
		let fieldComponentRef = this.htmlService.createUiComponentRef(canvasUiComponent.uiComponentType, this.viewContainerRef);

		fieldComponentRef.instance.properties.append(canvasUiComponent.properties);

		fieldComponentRef.changeDetectorRef.detectChanges();

		canvasUiComponent.htmlContent = this.htmlService.getHtmlForComponentRef(fieldComponentRef);

		setTimeout(() => {
			let element = document.getElementById(fieldComponentRef.instance.properties.getValue('id'));
			fieldComponentRef.instance.properties
				.getProperties()
				.filter(property => property instanceof CssProperty)
				.forEach(property => element.style[property.name] = property.value);
		}, 1);
	}
}

