import {Component, Inject, ViewChild, ViewContainerRef} from '@angular/core';
import {SafeHtml} from '@angular/platform-browser';
import {HtmlService} from "../services/HtmlService";
import {PropertiesDialogComponent} from "./properties-dialog/properties-dialog.component";
import {MatDialog} from "@angular/material/dialog";
import {CanvasUiComponent} from "../domain/canvasUiComponent";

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
		let canvasUiComponent = new CanvasUiComponent(uiComponent);
		canvasUiComponent.htmlContent = this.getInnerHtml(uiComponent);
		this.canvasUiComponents.push(canvasUiComponent);
	}

	generateHtml(): SafeHtml {
		return this.htmlService.getHtmlForElement(this.viewContainerRef.element.nativeElement);
	}

	getInnerHtml(uiComponent: any) {
		let uiComponentRef = this.htmlService.createUiComponent(uiComponent, this.viewContainerRef);
		return this.htmlService.getHtmlForComponentRef(uiComponentRef);
	}

	onUiComponentContextClick(event: Event, uiComponentId: number) {
		event.preventDefault();

		let canvasUiComponent = this.canvasUiComponents.find(uiComponent => uiComponent.id === uiComponentId);

		const dialogRef = this.dialog.open(PropertiesDialogComponent, {
			data: this.htmlService.createUiComponent(canvasUiComponent.uiComponentType, this.viewContainerRef).instance
		});

		dialogRef.afterClosed().subscribe(() => {
			console.log('The dialog was closed');
		});
	}
}

