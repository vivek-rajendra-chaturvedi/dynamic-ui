import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'ui-checkbox',
  templateUrl: './ui-checkbox.component.html',
  styleUrls: ['./ui-checkbox.component.scss']
})
export class UiCheckboxComponent implements OnInit {
  items = ['Yes', 'No'];

  constructor() { }

  ngOnInit(): void {
  }
}
