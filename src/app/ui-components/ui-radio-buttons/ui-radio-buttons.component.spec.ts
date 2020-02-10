import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UiRadioButtonsComponent } from './ui-radio-buttons.component';

describe('UiRadioButtonsComponent', () => {
  let component: UiRadioButtonsComponent;
  let fixture: ComponentFixture<UiRadioButtonsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UiRadioButtonsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UiRadioButtonsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
