import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SlideSwitcherComponent } from './slide-switcher.component';

describe('SlideSwitcherComponent', () => {
  let component: SlideSwitcherComponent;
  let fixture: ComponentFixture<SlideSwitcherComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SlideSwitcherComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SlideSwitcherComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
