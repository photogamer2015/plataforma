import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollectionsCenter } from './collections-center';

describe('CollectionsCenter', () => {
  let component: CollectionsCenter;
  let fixture: ComponentFixture<CollectionsCenter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollectionsCenter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CollectionsCenter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
