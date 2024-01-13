import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompetitorsProductsListComponent } from './competitors-products-list.component';

describe('CompetitorsProductsListComponent', () => {
  let component: CompetitorsProductsListComponent;
  let fixture: ComponentFixture<CompetitorsProductsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompetitorsProductsListComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CompetitorsProductsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
