export class Property {
	constructor(public name: string, public value: any) {
	}
}

export class CssProperty extends Property {
	constructor(name: string, value: any) {
		super(name, value);
	}
}

export class HelperProperty extends CssProperty {
	constructor(name: string, value: any) {
		super(name, value);
	}
}