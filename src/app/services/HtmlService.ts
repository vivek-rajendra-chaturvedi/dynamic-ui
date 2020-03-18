import {
	ComponentFactoryResolver,
	ComponentRef,
	EmbeddedViewRef,
	Inject,
	Injectable,
	ViewContainerRef
} from "@angular/core";
import {DomSanitizer, SafeHtml} from "@angular/platform-browser";
import {UiComponent} from "../ui-components/ui_component";

@Injectable({providedIn: "root"})
export class HtmlService {

	private factoryResolver: ComponentFactoryResolver;
	private sanitizer: DomSanitizer;

	constructor(@Inject(ComponentFactoryResolver) factoryResolver,
							@Inject(DomSanitizer) sanitizer) {
		this.sanitizer = sanitizer;
		this.factoryResolver = factoryResolver;
	}

	createUiComponentRef(uiComponent: any, viewContainerRef: ViewContainerRef): ComponentRef<UiComponent<any>> {
		const factory = this.factoryResolver.resolveComponentFactory(uiComponent);
		const component = factory.create(viewContainerRef.injector);
		component.changeDetectorRef.detectChanges();
		return component as ComponentRef<UiComponent<any>>;
	}

	getHtmlForComponentRef(component: ComponentRef<UiComponent<any>>): SafeHtml {
		let htmlElement = (component.hostView as EmbeddedViewRef<any>).rootNodes[0] as HTMLElement;
		return this.getHtmlForElement(htmlElement);
	}

	getHtmlForElement(htmlElement: HTMLElement): SafeHtml {
		return this.sanitizer.bypassSecurityTrustHtml(htmlElement.innerHTML);
	}

	getInnerHtml(uiComponent: any, viewContainerRef: ViewContainerRef) {
		let uiComponentRef = this.createUiComponentRef(uiComponent, viewContainerRef);
		return this.getHtmlForComponentRef(uiComponentRef);
	}
}