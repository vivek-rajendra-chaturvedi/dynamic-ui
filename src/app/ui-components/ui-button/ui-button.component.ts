import {Component, OnInit, Type} from '@angular/core';
import {UiComponent} from "../../domain/ui_component";
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";

@Component({
  selector: 'app-ui-button',
  templateUrl: './ui-button.component.html',
  styleUrls: ['./ui-button.component.scss']
})
export class UiButtonComponent implements OnInit, UiComponent<UiButtonComponent> {

  id: number;
  text: string;

  constructor() { }

  ngOnInit(): void {
    this.text = "Button!"
  }

  getProperties(): Property[] {
    return [
      new Property("Button Text", UiTextBoxComponent),
      new Property("width", UiTextBoxComponent),
      new Property("margin", UiTextBoxComponent)
    ];
  }

  getKind(): Type<UiButtonComponent> {
    return UiButtonComponent;
  }

  getValue(): any {
    return this.text;
  }

  setId(id: number) {
    this.id = id;
  }
}
