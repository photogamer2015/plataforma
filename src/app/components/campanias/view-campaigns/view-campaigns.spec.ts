import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCampaigns } from './view-campaigns';

describe('ViewCampaigns', () => {
  let component: ViewCampaigns;
  let fixture: ComponentFixture<ViewCampaigns>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewCampaigns]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewCampaigns);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
