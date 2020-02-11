import {Component, OnInit, Type} from '@angular/core';
import {UiComponent} from "../../domain/ui_component";
import {Property} from "../../domain/property";

@Component({
  selector: 'app-ui-text-box',
  templateUrl: './ui-text-box.component.html',
  styleUrls: ['./ui-text-box.component.scss']
})
export class UiTextBoxComponent implements OnInit, UiComponent<UiTextBoxComponent> {

  id: number;
  value: string;

  constructor() { }

  ngOnInit(): void {
  }

  getProperties(): Property[] {
    return [
      new Property("text", UiTextBoxComponent)
    ];
  }

  getKind(): Type<UiTextBoxComponent> {
    return UiTextBoxComponent
  }

  getValue(): any {
    return this.value;
  }

  setId(id: number) {
    this.id = id;
  }
}
