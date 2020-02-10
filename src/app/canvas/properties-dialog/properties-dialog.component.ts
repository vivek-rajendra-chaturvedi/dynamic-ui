import {Component, Inject, ViewChild, ViewContainerRef} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {UiComponent} from "../../domain/ui_component";
import {HtmlService} from "../../services/HtmlService";

@Component({
	selector: 'app-properties-dialog',
	templateUrl: './properties-dialog.component.html',
	styleUrls: ['./properties-dialog.component.scss']
})
export class PropertiesDialogComponent {

	private htmlService: HtmlService;

	@ViewChild('propertiesFormContainer', {read: ViewContainerRef}) viewContainerRef: ViewContainerRef;

	constructor(
		@Inject(MatDialogRef) public dialogRef: MatDialogRef<PropertiesDialogComponent>,
		@Inject(MAT_DIALOG_DATA) public uiComponent: UiComponent<any>,
		@Inject(HtmlService) htmlService) {
		this.htmlService = htmlService;
	}

	getInnerHtml(uiComponentType: any) {
		if (this.viewContainerRef) {
			let componentRef = this.htmlService.createUiComponent(uiComponentType, this.viewContainerRef);
			return this.htmlService.getHtmlForComponentRef(componentRef);
		}

		return {};
	}

	onSubmit() {
		this.dialogRef.close(false);
	}

	onClose() {
		this.dialogRef.close(false);
	}
}
