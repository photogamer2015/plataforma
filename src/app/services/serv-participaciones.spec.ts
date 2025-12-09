import { TestBed } from '@angular/core/testing';

import { ServParticipaciones } from './serv-participaciones';

describe('ServParticipaciones', () => {
  let service: ServParticipaciones;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServParticipaciones);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
