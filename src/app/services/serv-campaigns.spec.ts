import { TestBed } from '@angular/core/testing';

import { ServCampaigns } from './serv-campaigns';

describe('ServCampaigns', () => {
  let service: ServCampaigns;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServCampaigns);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
