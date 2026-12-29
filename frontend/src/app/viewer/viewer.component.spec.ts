import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewerComponent } from './viewer.component';

describe('ViewerComponent', () => {
  let component: ViewerComponent;
  let fixture: ComponentFixture<ViewerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ViewerComponent);
    component = fixture.componentInstance;
    component.fileDetails = { url: '', ext: 'pdf', filename: 'test.pdf' };
    // The real viewer needs its library files, which the unit test server lacks.
    spyOn(component, 'loadDocument');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    expect(component.loadDocument).toHaveBeenCalled();
  });
});
