import {Component, Inject, ViewChild, ViewContainerRef} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {HtmlService} from "../../services/HtmlService";
import {PropertyUiComponent} from "../../domain/PropertyUiComponent";
import {Property} from "../../domain/property";

@Component({
	selector: 'app-properties-dialog',
	templateUrl: './properties-dialog.component.html',
	styleUrls: ['./properties-dialog.component.scss']
})
export class PropertiesDialogComponent {

	fields: PropertyUiComponent[] = [];

	@ViewChild('propertiesFormContainer', {read: ViewContainerRef}) set viewContainerRef(ref: ViewContainerRef) {
		this.fields = this.properties.map(property => {
			let propertyComponent = new PropertyUiComponent(property);

			let fieldComponentRef = this.htmlService.createUiComponent(property.uiComponentType, ref);

			fieldComponentRef.instance.setProperty("id", propertyComponent.id);
			fieldComponentRef.instance.setValue(property.value);

			fieldComponentRef.changeDetectorRef.detectChanges();

			propertyComponent.htmlContent = this.htmlService.getHtmlForComponentRef(fieldComponentRef);

			return propertyComponent;
		})
	}

	constructor(
		@Inject(MatDialogRef) public dialogRef: MatDialogRef<PropertiesDialogComponent>,
		@Inject(MAT_DIALOG_DATA) public properties: Property[],
		@Inject(HtmlService) public htmlService) {
	}

	onSubmit() {
		this.fields.forEach(field => {
			this.properties.find(property => property.name === field.label).value = (<HTMLInputElement>document.getElementById(field.id)).value;
		});
		this.dialogRef.close(true);
	}

	onClose() {
		this.dialogRef.close(false);
	}
}
