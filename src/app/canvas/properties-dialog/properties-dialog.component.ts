import {Component, Inject, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {UiComponent} from "../../domain/ui_component";
import {HtmlService} from "../../services/HtmlService";
import {PropertyUiComponent} from "../../domain/PropertyUiComponent";

@Component({
	selector: 'app-properties-dialog',
	templateUrl: './properties-dialog.component.html',
	styleUrls: ['./properties-dialog.component.scss']
})
export class PropertiesDialogComponent implements OnInit {

	fields: PropertyUiComponent[] = [];

	@ViewChild('propertiesFormContainer', {read: ViewContainerRef}) set viewContainerRef(ref: ViewContainerRef) {
		this.fields.forEach(field => {
			field.htmlContent = this.htmlService.getInnerHtml(field.uiComponentType, ref);
		})
	}

	constructor(
		@Inject(MatDialogRef) public dialogRef: MatDialogRef<PropertiesDialogComponent>,
		@Inject(MAT_DIALOG_DATA) public uiComponent: UiComponent<any>,
		@Inject(HtmlService) public htmlService) {
	}

	ngOnInit(): void {
		this.fields = this.uiComponent.getProperties().map(property => new PropertyUiComponent(property));
	}

	onSubmit() {
		// this.fields.forEach(value => console.log(value.getValue()));
		this.dialogRef.close(false);
	}

	onClose() {
		this.dialogRef.close(false);
	}
}
