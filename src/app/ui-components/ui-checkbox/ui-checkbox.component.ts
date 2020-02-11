import {Component, OnInit, Type} from '@angular/core';
import {UiComponent} from "../../domain/ui_component";
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";

@Component({
  selector: 'ui-checkbox',
  templateUrl: './ui-checkbox.component.html',
  styleUrls: ['./ui-checkbox.component.scss']
})
export class UiCheckboxComponent implements OnInit, UiComponent<UiCheckboxComponent> {

  id: number;
  items = ['Yes', 'No'];

  constructor() { }

  ngOnInit(): void {
  }

  getProperties(): Property[] {
    return [
      new Property("text", UiTextBoxComponent)
    ];
  }

  getKind(): Type<UiCheckboxComponent> {
    return UiCheckboxComponent;
  }

  getValue(): any {
    return "";
  }

  setId(id: number) {
    this.id = id;
  }
}
