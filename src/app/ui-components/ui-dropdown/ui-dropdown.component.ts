import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ui-dropdown',
  templateUrl: './ui-dropdown.component.html',
  styleUrls: ['./ui-dropdown.component.scss']
})
export class UiDropdownComponent implements OnInit {
  items = ['One', 'Two', 'Three'];

  constructor() { }

  ngOnInit(): void {
  }

}
