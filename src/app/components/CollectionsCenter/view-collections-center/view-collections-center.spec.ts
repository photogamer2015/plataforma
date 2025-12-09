import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewCollectionsCenter } from './view-collections-center';

describe('ViewCollectionsCenter', () => {
  let component: ViewCollectionsCenter;
  let fixture: ComponentFixture<ViewCollectionsCenter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewCollectionsCenter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewCollectionsCenter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
