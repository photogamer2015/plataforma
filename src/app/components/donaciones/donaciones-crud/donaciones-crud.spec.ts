import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DonacionesCrud } from './donaciones-crud';

describe('DonacionesCrud', () => {
  let component: DonacionesCrud;
  let fixture: ComponentFixture<DonacionesCrud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DonacionesCrud]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DonacionesCrud);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
