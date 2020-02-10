import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ui-label',
  templateUrl: './ui-label.component.html',
  styleUrls: ['./ui-label.component.scss']
})
export class UiLabelComponent implements OnInit {
  text: string;

  constructor() { }

  ngOnInit(): void {
    this.text = "The Great Labeler!!!"
  }

}
