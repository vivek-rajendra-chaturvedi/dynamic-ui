import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ui-radio-buttons',
  templateUrl: './ui-radio-buttons.component.html',
  styleUrls: ['./ui-radio-buttons.component.scss']
})
export class UiRadioButtonsComponent implements OnInit {

  items = ['1', '2'];

  constructor() { }

  ngOnInit(): void {
  }

}
