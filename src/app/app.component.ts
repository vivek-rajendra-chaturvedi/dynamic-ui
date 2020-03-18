import {Component, ViewChild} from '@angular/core';
import {CanvasComponent} from "./canvas/canvas.component";
import {UiComponent} from "./ui-components/ui_component";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'dynamic-ui';

  @ViewChild("openSpace") canvas: CanvasComponent;


  addUiComponent(uiComponent: any) {
    this.canvas.addUiComponent(uiComponent);
  }

	generateHtml() {
		console.log(this.canvas.generateHtml().toString());
	}
}
