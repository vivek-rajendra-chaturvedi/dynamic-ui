import {Component, OnInit, Type} from '@angular/core';
import {Property} from "../../domain/property";
import {UiTextBoxComponent} from "../ui-text-box/ui-text-box.component";
import {UiComponent} from "../../domain/ui_component";

@Component({
  selector: 'app-ui-label',
  templateUrl: './ui-label.component.html',
  styleUrls: ['./ui-label.component.scss']
})
export class UiLabelComponent implements OnInit, UiComponent<UiLabelComponent> {
  text: string;

  constructor() { }

  ngOnInit(): void {
    this.text = "The Great Labeler!!!"
  }

  getProperties(): Property<any>[] {
    return [
      new Property<UiTextBoxComponent>("text")
    ];
  }

  getKind(): Type<UiLabelComponent> {
    return UiLabelComponent;
  }
}
