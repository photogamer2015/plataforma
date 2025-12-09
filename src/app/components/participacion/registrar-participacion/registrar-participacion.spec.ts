import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarParticipacion } from './registrar-participacion';

describe('RegistrarParticipacion', () => {
  let component: RegistrarParticipacion;
  let fixture: ComponentFixture<RegistrarParticipacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarParticipacion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarParticipacion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
