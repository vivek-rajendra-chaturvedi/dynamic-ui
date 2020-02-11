import {Component, Inject, ViewChild, ViewContainerRef} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {UiComponent} from "../../domain/ui_component";
import {HtmlService} from "../../services/HtmlService";
import {PropertyUiComponent} from "../../domain/PropertyUiComponent";

@Component({
	selector: 'app-properties-dialog',
	templateUrl: './properties-dialog.component.html',
	styleUrls: ['./properties-dialog.component.scss']
})
export class PropertiesDialogComponent {

	fields: PropertyUiComponent[] = [];

	@ViewChild('propertiesFormContainer', {read: ViewContainerRef}) set viewContainerRef(ref: ViewContainerRef) {
		this.fields = this.uiComponent.getProperties().map(property => {
			let propertyComponent = new PropertyUiComponent(property);

			let fieldComponentRef = this.htmlService.createUiComponent(property.uiComponentType, ref);

			fieldComponentRef.instance.setId(propertyComponent.id);

			fieldComponentRef.changeDetectorRef.detectChanges();

			propertyComponent.htmlContent = this.htmlService.getHtmlForComponentRef(fieldComponentRef);

			return propertyComponent;
		})
	}

	constructor(
		@Inject(MatDialogRef) public dialogRef: MatDialogRef<PropertiesDialogComponent>,
		@Inject(MAT_DIALOG_DATA) public uiComponent: UiComponent<any>,
		@Inject(HtmlService) public htmlService) {
	}

	onSubmit() {
		let data = {};
		this.fields.forEach(field => {
			data[field.label] = (<HTMLInputElement>document.getElementById(field.id)).value;
		});
		this.dialogRef.close(data);
	}

	onClose() {
		this.dialogRef.close(false);
	}
}
