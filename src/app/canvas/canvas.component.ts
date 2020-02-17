import {Component, Inject, ViewChild, ViewContainerRef} from '@angular/core';
import {SafeHtml} from '@angular/platform-browser';
import {HtmlService} from "../services/HtmlService";
import {PropertiesDialogComponent} from "./properties-dialog/properties-dialog.component";
import {MatDialog} from "@angular/material/dialog";
import {CanvasUiComponent} from "../domain/canvasUiComponent";
import {CssProperty} from "../domain/css_property";
import {Properties} from "../domain/properties";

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
		let fieldComponentRef = this.htmlService.createUiComponentRef(uiComponent, this.viewContainerRef);

		let canvasUiComponent = new CanvasUiComponent(uiComponent, fieldComponentRef.instance.properties);

		this.renderUiComponent(canvasUiComponent, new Properties());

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
				this.renderUiComponent(canvasUiComponent, properties);
			}
		});
	}

	private renderUiComponent(canvasUiComponent: CanvasUiComponent, properties: Properties) {
		let fieldComponentRef = this.htmlService.createUiComponentRef(canvasUiComponent.uiComponentType, this.viewContainerRef);

		fieldComponentRef.instance.properties.append(properties);

		fieldComponentRef.changeDetectorRef.detectChanges();

		canvasUiComponent.htmlContent = this.htmlService.getHtmlForComponentRef(fieldComponentRef);

		setTimeout(() => {
			let element = document.getElementById(fieldComponentRef.instance.properties.getProperty('id'));
			fieldComponentRef.instance.properties
				.getProperties()
				.filter(property => property instanceof CssProperty)
				.forEach(property => element.style[property.name] = property.value);
		}, 1);
	}
}

