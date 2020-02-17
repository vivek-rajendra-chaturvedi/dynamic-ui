import {Component, Inject, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {HtmlService} from "../../services/HtmlService";
import {PropertyUiComponent} from "../../domain/PropertyUiComponent";
import {Properties} from "../../domain/properties";

@Component({
	selector: 'app-properties-dialog',
	templateUrl: './properties-dialog.component.html',
	styleUrls: ['./properties-dialog.component.scss']
})
export class PropertiesDialogComponent implements OnInit{

	fields: PropertyUiComponent[] = [];

	@ViewChild('propertiesFormContainer') viewContainerRef: ViewContainerRef;

	constructor(
		@Inject(MatDialogRef) public dialogRef: MatDialogRef<PropertiesDialogComponent>,
		@Inject(MAT_DIALOG_DATA) public properties: Properties,
		@Inject(HtmlService) public htmlService) {
	}

	ngOnInit() {
		this.fields = this.properties.getProperties().map(property => new PropertyUiComponent(property));
	}

	onSubmit() {
		this.fields.forEach(field => {
			this.properties.setProperty(field.label, field.value);
		});
		this.dialogRef.close(this.properties);
	}

	onClose() {
		this.dialogRef.close(false);
	}
}
