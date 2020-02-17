import {Component, Inject, ViewChild, ViewContainerRef} from '@angular/core';
import {SafeHtml} from '@angular/platform-browser';
import {HtmlService} from "../services/HtmlService";
import {PropertiesDialogComponent} from "./properties-dialog/properties-dialog.component";
import {MatDialog} from "@angular/material/dialog";
import {CanvasUiComponent} from "../domain/canvasUiComponent";
import {CssProperty} from "../domain/css_property";

@Component({
	selector: 'open-space',
	templateUrl: './canvas.component.html',
	styleUrls: ['./canvas.component.scss']
})
export class CanvasComponent {

	@ViewChild('openSpaceContainer', {read: ViewContainerRef}) viewContainerRef: ViewContainerRef;

	canvasUiComponents: CanvasUiComponent[] = [];

	private htmlService: HtmlService;

	constructor(@Inject(HtmlService) htmlService,
							@Inject(MatDialog) public dialog) {
		this.htmlService = htmlService;
	}

	addUiComponent(uiComponent: any) {
		let fieldComponentRef = this.htmlService.createUiComponent(uiComponent, this.viewContainerRef);

		let canvasUiComponent = new CanvasUiComponent(uiComponent, fieldComponentRef.instance.getProperties());

		canvasUiComponent.htmlContent = this.htmlService.getHtmlForComponentRef(fieldComponentRef);

		canvasUiComponent.htmlContent = this.htmlService.getInnerHtml(uiComponent, this.viewContainerRef);
		this.canvasUiComponents.push(canvasUiComponent);
	}

	generateHtml(): SafeHtml {
		return this.htmlService.getHtmlForElement(this.viewContainerRef.element.nativeElement);
	}

	onUiComponentContextClick(event: Event, uiComponentId: string) {
		event.preventDefault();

		let canvasUiComponent = this.canvasUiComponents.find(uiComponent => uiComponent.id === uiComponentId);

		const dialogRef = this.dialog.open(PropertiesDialogComponent, {
			data: canvasUiComponent.properties
		});

		dialogRef.afterClosed().subscribe(properties => {
			if (properties) {
				let fieldComponentRef = this.htmlService.createUiComponent(canvasUiComponent.uiComponentType, this.viewContainerRef);

				properties.forEach(property => fieldComponentRef.instance.setProperty(property.name, property.value));

				fieldComponentRef.changeDetectorRef.detectChanges();

				canvasUiComponent.htmlContent = this.htmlService.getHtmlForComponentRef(fieldComponentRef);

				setTimeout(() => {
					let element = document.getElementById(fieldComponentRef.instance.getProperty('id'));
					properties
						.filter(property => property instanceof CssProperty)
						.forEach(property => element.style[property.name] = property.value);
				}, 1);
			}
		});
	}
}

