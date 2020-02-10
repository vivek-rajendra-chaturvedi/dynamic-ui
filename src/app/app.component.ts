import {Component, ViewChild} from '@angular/core';
import {CanvasComponent} from "./canvas/canvas.component";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'dynamic-ui';

  @ViewChild("openSpace") canvas: CanvasComponent;


  addUiComponent(uiComponent) {
    this.canvas.addUiComponent(uiComponent);
  }

	generateHtml() {
		console.log(this.canvas.getHtml().toString());
	}
}
