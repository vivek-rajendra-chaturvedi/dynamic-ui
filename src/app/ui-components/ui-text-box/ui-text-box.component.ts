import { Component, OnInit } from '@angular/core';
import {UiComponent} from "../../domain/ui_component";
import {Property} from "../../domain/property";

@Component({
  selector: 'app-ui-text-box',
  templateUrl: './ui-text-box.component.html',
  styleUrls: ['./ui-text-box.component.scss']
})
export class UiTextBoxComponent implements OnInit, UiComponent {

  constructor() { }

  ngOnInit(): void {
  }

  getProperties(): Property[] {
    return [
      new Property("text", UiTextBoxComponent)
    ];
  }

  getKind(): any {
    return UiTextBoxComponent
  }
}
