import {Component, OnInit, Type} from '@angular/core';
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";
import {UiComponent} from "../../domain/ui_component";

@Component({
  selector: 'app-ui-radio-buttons',
  templateUrl: './ui-radio-buttons.component.html',
  styleUrls: ['./ui-radio-buttons.component.scss']
})
export class UiRadioButtonsComponent implements OnInit, UiComponent<UiRadioButtonsComponent> {

  id: number;
  items = ['1', '2'];

  constructor() { }

  ngOnInit(): void {
  }

  getProperties(): Property[] {
    return [
      new Property("text", UiTextBoxComponent)
    ];
  }

  getKind(): Type<UiRadioButtonsComponent> {
    return UiRadioButtonsComponent;
  }

  getValue(): any {
    return "";
  }

  setId(id: number) {
    this.id = id;
  }
}
