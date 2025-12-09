import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewParticacion } from './view-particacion';

describe('ViewParticacion', () => {
  let component: ViewParticacion;
  let fixture: ComponentFixture<ViewParticacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewParticacion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewParticacion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
