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

	@ViewChild('openSpaceContainer') viewContainerRef: ViewContainerRef;

	uiComponents: UiComponent<any>[] = [];

	private htmlUtilsService: HtmlService;

	constructor(@Inject(HtmlService) htmlUtilsService,
							@Inject(MatDialog) public dialog) {
		this.htmlUtilsService = htmlUtilsService;
	}

	addUiComponent(uiComponent: any) {
		let uiComponentComponentRef = this.htmlUtilsService.createUiComponent(uiComponent, this.viewContainerRef);
		this.uiComponents.push(uiComponentComponentRef.instance);
	}

	generateHtml(): SafeHtml {
		return this.htmlUtilsService.getHtmlForElement(this.viewContainerRef.element.nativeElement);
	}

	getInnerHtml(uiComponent: UiComponent<any>) {
		let uiComponentRef = this.htmlUtilsService.createUiComponent(uiComponent.getKind(), this.viewContainerRef);
		return this.htmlUtilsService.getHtmlForComponentRef(uiComponentRef);
	}

	onUiComponentContextClick(uiComponent: UiComponent<any>) {
		console.log(uiComponent.getKind().name);
		const dialogRef = this.dialog.open(PropertiesDialogComponent, {
			width: '250px',
			data: uiComponent
		});

		dialogRef.afterClosed().subscribe(() => {
			console.log('The dialog was closed');
		});
	}
}
