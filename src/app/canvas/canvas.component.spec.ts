import { TestBed, async } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { CanvasComponent } from './canvas.component';

describe('AppComponent', () => {
  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [
        RouterTestingModule
      ],
      declarations: [
        CanvasComponent
      ],
    }).compileComponents();
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(CanvasComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'dynamic-ui'`, () => {
    const fixture = TestBed.createComponent(CanvasComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('dynamic-ui');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(CanvasComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('.content span').textContent).toContain('dynamic-ui app is running!');
  });
});
