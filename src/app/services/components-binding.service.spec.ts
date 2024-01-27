import { TestBed } from '@angular/core/testing';

import { ComponentsBindingService } from './components-binding.service';

describe('ComponentsBindingService', () => {
  let service: ComponentsBindingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ComponentsBindingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
