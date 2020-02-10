import {Component, Inject, OnInit, ViewChild, ViewContainerRef} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogRef} from "@angular/material/dialog";
import {UiComponent} from "../../domain/ui_component";
import {HtmlService} from "../../services/HtmlService";

@Component({
	selector: 'app-properties-dialog',
	templateUrl: './properties-dialog.component.html',
	styleUrls: ['./properties-dialog.component.scss']
})
export class PropertiesDialogComponent implements OnInit {

	@ViewChild("propertiesFormContainer") private viewContainerRef: ViewContainerRef;

	constructor(
		public dialogRef: MatDialogRef<PropertiesDialogComponent>,
		@Inject(MAT_DIALOG_DATA) public data: UiComponent,
		@Inject(HtmlService) public htmlService) {
	}

	ngOnInit(): void {
	}

	getInnerHtml(uiComponent: UiComponent) {
		return this.htmlService.getHtmlForUiComponent(uiComponent.getKind(), this.viewContainerRef);
	}

	onSubmit() {
		this.dialogRef.close(false);
	}

	onClose() {
		this.dialogRef.close(false);
	}
}
