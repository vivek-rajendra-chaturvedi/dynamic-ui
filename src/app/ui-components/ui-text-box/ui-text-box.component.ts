import {Component, OnInit, Type} from '@angular/core';
import {UiComponent} from "../../domain/ui_component";
import {Property} from "../../domain/property";

@Component({
  selector: 'app-ui-text-box',
  templateUrl: './ui-text-box.component.html',
  styleUrls: ['./ui-text-box.component.scss']
})
export class UiTextBoxComponent implements OnInit, UiComponent<UiTextBoxComponent> {

  constructor() { }

  ngOnInit(): void {
  }

  getProperties(): Property<any>[] {
    return [
      new Property<UiTextBoxComponent>("text")
    ];
  }

  getKind(): Type<UiTextBoxComponent> {
    return UiTextBoxComponent
  }
}
