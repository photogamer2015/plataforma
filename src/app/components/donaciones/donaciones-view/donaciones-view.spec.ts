import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonacionesView } from './donaciones-view';

describe('DonacionesView', () => {
  let component: DonacionesView;
  let fixture: ComponentFixture<DonacionesView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonacionesView]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DonacionesView);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
