import { TestBed } from '@angular/core/testing';

import { AnimateOnScroll } from './animate-on-scroll';

describe('AnimateOnScroll', () => {
  let service: AnimateOnScroll;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AnimateOnScroll);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
