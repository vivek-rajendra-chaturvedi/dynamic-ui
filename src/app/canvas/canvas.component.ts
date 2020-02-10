import {Component, ComponentFactoryResolver, EmbeddedViewRef, Inject, ViewChild, ViewContainerRef} from '@angular/core';
import {DomSanitizer, SafeHtml} from '@angular/platform-browser';

@Component({
	selector: 'open-space',
	templateUrl: './canvas.component.html',
	styleUrls: ['./canvas.component.scss']
})
export class CanvasComponent {

	private factoryResolver: ComponentFactoryResolver;
	private sanitizer;

	@ViewChild('openSpaceContainer', {read: ViewContainerRef}) viewContainerRef: ViewContainerRef

	ui_components: SafeHtml[] = [];

	constructor(@Inject(ComponentFactoryResolver) factoryResolver,
							@Inject(DomSanitizer) sanitizer) {
		this.sanitizer = sanitizer;
		this.factoryResolver = factoryResolver;
	}

	addUiComponent(uiComponent) {
		let htmlElement = this.getInnerHtml(uiComponent);
		this.ui_components.push(htmlElement);
	}

	getHtml(): SafeHtml {
		return this.sanitizer.bypassSecurityTrustHtml(this.viewContainerRef.element.nativeElement.innerHTML);
	}

	private getInnerHtml(uiComponent) {
		const factory = this.factoryResolver.resolveComponentFactory(uiComponent);
		const component = factory.create(this.viewContainerRef.injector);
		component.changeDetectorRef.detectChanges();
		let htmlElement = (component.hostView as EmbeddedViewRef<any>).rootNodes[0] as HTMLElement;
		return this.sanitizer.bypassSecurityTrustHtml(htmlElement.innerHTML);
	}
}
