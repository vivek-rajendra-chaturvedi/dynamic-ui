import {Component, EventEmitter, OnInit, Output} from '@angular/core';
import {UiButtonComponent} from "../ui-components/ui-button/ui-button.component";

@Component({
  selector: 'toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss']
})
export class ToolbarComponent implements OnInit {

  @Output() onAddUiComponent = new EventEmitter<any>();

  constructor() { }

  ngOnInit(): void {
  }

  onAddButton() {
    this.onAddUiComponent.emit(UiButtonComponent);
  }
}
