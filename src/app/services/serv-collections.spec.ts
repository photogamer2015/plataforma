import { TestBed } from '@angular/core/testing';

import { ServCollections } from './serv-collections';

describe('ServCollections', () => {
  let service: ServCollections;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServCollections);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
