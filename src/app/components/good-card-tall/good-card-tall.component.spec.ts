import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoodCardTallComponent } from './good-card-tall.component';

describe('GoodCardTallComponent', () => {
  let component: GoodCardTallComponent;
  let fixture: ComponentFixture<GoodCardTallComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoodCardTallComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GoodCardTallComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
