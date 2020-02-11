import {Component, OnInit, Type} from '@angular/core';
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";
import {UiComponent} from "../../domain/ui_component";

@Component({
  selector: 'app-ui-dropdown',
  templateUrl: './ui-dropdown.component.html',
  styleUrls: ['./ui-dropdown.component.scss']
})
export class UiDropdownComponent implements OnInit, UiComponent<UiDropdownComponent> {
  id: number;
  items = ['One', 'Two', 'Three'];

  constructor() { }

  ngOnInit(): void {
  }

  getProperties(): Property[] {
    return [
      new Property("text", UiTextBoxComponent)
    ];
  }

  getKind(): Type<UiDropdownComponent> {
    return UiDropdownComponent;
  }

  getValue(): any {
    return "";
  }

  setId(id: number) {
    this.id = id;
  }
}
