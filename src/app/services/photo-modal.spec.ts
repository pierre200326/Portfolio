import { TestBed } from '@angular/core/testing';

import { PhotoModal } from './photo-modal';

describe('PhotoModal', () => {
  let service: PhotoModal;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PhotoModal);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
