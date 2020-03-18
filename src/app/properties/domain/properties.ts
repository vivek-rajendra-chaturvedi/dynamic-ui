import {CssProperty, DragProperty, Property} from "./property";

export class Properties {
	private properties: Property[] = [];

	add(property: Property): Properties {
		let existingProperty = this.findProperty(property.name);
		if (existingProperty) {
			existingProperty.value = property.value;
		} else {
			this.properties.push(property);
		}
		return this;
	}

	append(properties: Properties): Properties {
		properties.getProperties().forEach(property => this.add(property));
		return this;
	}

	getProperties(): Property[] {
		return this.properties;
	}

	getValue(name: string) {
		return this.findProperty(name).value;
	}

	getProperty(name: string) {
		return this.findProperty(name);
	}

	setProperty(name: string, value: any) {
		this.findProperty(name).value = value;
	}

	private findProperty(name: string) {
		return this.properties.find(property => property.name === name);
	}

	static DEFAULT(): Properties {
		return new Properties()
			.add(new CssProperty("width", "wrap"))
			.add(new CssProperty("margin", "5px"))
			.add(new CssProperty("color", "#000000"))
			.add(new CssProperty("background-color", ""))
			.add(new CssProperty("font-weight", "300"))
			.add(new CssProperty("font-size", "18px"))
			.add(new DragProperty("within"));
	}
}