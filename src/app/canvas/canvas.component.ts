import {Component, Inject, ViewChild, ViewContainerRef} from '@angular/core';
import {SafeHtml} from '@angular/platform-browser';
import {HtmlService} from "../services/HtmlService";
import {UiComponent} from "../domain/ui_component";
import {PropertiesDialogComponent} from "./properties-dialog/properties-dialog.component";
import {MatDialog} from "@angular/material/dialog";

@Component({
	selector: 'open-space',
	templateUrl: './canvas.component.html',
	styleUrls: ['./canvas.component.scss']
})
export class CanvasComponent {

	@ViewChild('openSpaceContainer', {read: ViewContainerRef}) viewContainerRef: ViewContainerRef;

	uiComponents: UiComponent<any>[] = [];

	private htmlService: HtmlService;

	constructor(@Inject(HtmlService) htmlService,
							@Inject(MatDialog) public dialog) {
		this.htmlService = htmlService;
	}

	addUiComponent(uiComponent: any) {
		let uiComponentComponentRef = this.htmlService.createUiComponent(uiComponent, this.viewContainerRef);
		this.uiComponents.push(uiComponentComponentRef.instance);
	}

	generateHtml(): SafeHtml {
		return this.htmlService.getHtmlForElement(this.viewContainerRef.element.nativeElement);
	}

	getInnerHtml(uiComponent: UiComponent<any>) {
		let uiComponentRef = this.htmlService.createUiComponent(uiComponent.getKind(), this.viewContainerRef);
		return this.htmlService.getHtmlForComponentRef(uiComponentRef);
	}

	onUiComponentContextClick(event: Event, uiComponent: UiComponent<any>) {
		console.log(uiComponent.getKind().name);
		event.preventDefault();

		const dialogRef = this.dialog.open(PropertiesDialogComponent, {
			data: uiComponent
		});

		dialogRef.afterClosed().subscribe(() => {
			console.log('The dialog was closed');
		});
	}
}
