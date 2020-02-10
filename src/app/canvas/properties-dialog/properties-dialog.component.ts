import {Component, ComponentRef, Inject, ViewChild, ViewContainerRef} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {UiComponent} from "../../domain/ui_component";
import {HtmlService} from "../../services/HtmlService";
import {Property} from "../../domain/property";

@Component({
	selector: 'app-properties-dialog',
	templateUrl: './properties-dialog.component.html',
	styleUrls: ['./properties-dialog.component.scss']
})
export class PropertiesDialogComponent {

	private htmlService: HtmlService;
	private fields: Map<string, ComponentRef<UiComponent<any>>> = new Map<string, ComponentRef<UiComponent<any>>>();

	properties: Property[];

	@ViewChild('propertiesFormContainer', {read: ViewContainerRef}) viewContainerRef: ViewContainerRef;

	constructor(
		@Inject(MatDialogRef) public dialogRef: MatDialogRef<PropertiesDialogComponent>,
		@Inject(MAT_DIALOG_DATA) public uiComponent: UiComponent<any>,
		@Inject(HtmlService) htmlService) {
		this.htmlService = htmlService;
		this.properties = uiComponent.getProperties();
	}

	getInnerHtml(property: Property) {
		if (this.viewContainerRef) {
			let componentRef: ComponentRef<UiComponent<any>>;

			if (this.fields.has(property.text)) {
				componentRef = this.fields.get(property.text);
			} else {
				componentRef = this.htmlService.createUiComponent(property.uiComponentType, this.viewContainerRef);
				this.fields.set(property.text, componentRef);
			}

			return this.htmlService.getHtmlForComponentRef(componentRef);
		}

		return {};
	}

	onSubmit() {
		this.fields.forEach(value => console.log(value.instance.getValue()));
		this.dialogRef.close(false);
	}

	onClose() {
		this.dialogRef.close(false);
	}
}
