import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrudCollectionsCenter } from './crud-collections-center';

describe('CrudCollectionsCenter', () => {
  let component: CrudCollectionsCenter;
  let fixture: ComponentFixture<CrudCollectionsCenter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrudCollectionsCenter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrudCollectionsCenter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
