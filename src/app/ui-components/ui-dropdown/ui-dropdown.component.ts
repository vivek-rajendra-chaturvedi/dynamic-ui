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
  items = ['One', 'Two', 'Three'];

  constructor() { }

  ngOnInit(): void {
  }

  getProperties(): Property<any>[] {
    return [
      new Property<UiTextBoxComponent>("text")
    ];
  }

  getKind(): Type<UiDropdownComponent> {
    return UiDropdownComponent;
  }
}
