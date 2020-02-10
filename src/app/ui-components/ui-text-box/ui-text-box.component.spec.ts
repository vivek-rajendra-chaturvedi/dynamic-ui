import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { UiTextBoxComponent } from './ui-text-box.component';

describe('UiTextBoxComponent', () => {
  let component: UiTextBoxComponent;
  let fixture: ComponentFixture<UiTextBoxComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ UiTextBoxComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UiTextBoxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
