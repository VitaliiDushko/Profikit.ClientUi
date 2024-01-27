import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ComponentsBindingService {

  private sliderEventSubject = new Subject<boolean>();

  sliderEvent$ = this.sliderEventSubject.asObservable();

  constructor() { }

  emitSliderEvent(value: boolean) {
    this.sliderEventSubject.next(value);
  }
}
