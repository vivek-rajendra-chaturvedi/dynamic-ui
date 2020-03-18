export class Property {
	constructor(public name: string, public value: any) {
	}
}

export class CssProperty extends Property {
	constructor(name: string, value: any) {
		super(name, value);
	}
}

export class DragProperty extends CssProperty {
	constructor(name: string) {
		super(name, null);
	}
}

export class HelperProperty extends CssProperty {
	constructor(name: string, value: any) {
		super(name, value);
	}
}