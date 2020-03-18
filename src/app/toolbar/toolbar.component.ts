import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {UiButtonComponent} from "../ui-components/ui-button/ui-button.component";
import {UiTextBoxComponent} from "../ui-components/ui-text-box/ui-text-box.component";
import {UiRadioButtonsComponent} from "../ui-components/ui-radio-buttons/ui-radio-buttons.component";
import {UiLabelComponent} from "../ui-components/ui-label/ui-label.component";
import {UiDropdownComponent} from "../ui-components/ui-dropdown/ui-dropdown.component";
import {UiCheckboxComponent} from "../ui-components/ui-checkbox/ui-checkbox.component";
import {UiDivComponent} from "../ui-components/ui-div/ui-div.component";

@Component({
  selector: 'toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss']
})
export class ToolbarComponent implements OnInit {

  @Output() onAddUiComponent = new EventEmitter<any>();

  @Output() onGenerateHtml = new EventEmitter<void>();

  constructor() { }

  ngOnInit(): void {
  }

  onAddButton() {
    this.onAddUiComponent.emit(UiButtonComponent);
  }

  onAddTextBox() {
    this.onAddUiComponent.emit(UiTextBoxComponent);
  }

  onAddCheckBox() {
    this.onAddUiComponent.emit(UiCheckboxComponent);
  }

  onAddDropDown() {
    this.onAddUiComponent.emit(UiDropdownComponent);
  }

  onAddLabel() {
    this.onAddUiComponent.emit(UiLabelComponent);
  }

  onAddRadioButtons() {
    this.onAddUiComponent.emit(UiRadioButtonsComponent);
  }

  onAddDiv() {
    this.onAddUiComponent.emit(UiDivComponent);
  }

	onGenerateHtmlButton() {
		this.onGenerateHtml.emit();
	}
}
