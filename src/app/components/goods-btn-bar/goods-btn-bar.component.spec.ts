import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoodsBtnBarComponent } from './goods-btn-bar.component';

describe('GoodsBtnBarComponent', () => {
  let component: GoodsBtnBarComponent;
  let fixture: ComponentFixture<GoodsBtnBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoodsBtnBarComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(GoodsBtnBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
