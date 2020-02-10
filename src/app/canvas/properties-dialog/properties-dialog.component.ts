import {Component, Inject, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {UiComponent} from "../../domain/ui_component";
import {HtmlService} from "../../services/HtmlService";

@Component({
	selector: 'app-properties-dialog',
	templateUrl: './properties-dialog.component.html',
	styleUrls: ['./properties-dialog.component.scss']
})
export class PropertiesDialogComponent<T> implements OnInit {

	@ViewChild("propertiesFormContainer") private viewContainerRef: ViewContainerRef;

	constructor(
		public dialogRef: MatDialogRef<PropertiesDialogComponent<any>>,
		@Inject(MAT_DIALOG_DATA) public data: UiComponent<T>,
		@Inject(HtmlService) public htmlService) {
	}

	ngOnInit(): void {
	}

	getInnerHtml() {
		return this.htmlService.getHtmlForUiComponent(this.data.getKind(), this.viewContainerRef);
	}

	onSubmit() {
		this.dialogRef.close(false);
	}

	onClose() {
		this.dialogRef.close(false);
	}
}
