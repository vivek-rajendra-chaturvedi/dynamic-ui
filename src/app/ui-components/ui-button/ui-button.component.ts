import {Component, OnInit} from '@angular/core';

@Component({
  selector: 'app-ui-button',
  templateUrl: './ui-button.component.html',
  styleUrls: ['./ui-button.component.scss']
})
export class UiButtonComponent implements OnInit {

  text: string;

  constructor() { }

  ngOnInit(): void {
    this.text = "Button!"
  }

  setText(text: string) {
    this.text = text;
  }

}
