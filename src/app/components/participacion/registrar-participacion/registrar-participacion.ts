import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'; // Importamos ReactiveFormsModule
import { Campaigns } from '../../../Models/campanias';
import { Collections } from '../../../Models/collections';
import { ServCollections } from '../../../services/serv-collections';
import { ServParticipaciones } from '../../../services/serv-participaciones';
import { Participaciones } from '../../../Models/participaciones';


@Component({
  selector: 'app-registrar-participacion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], // <--- IMPORTANTE: ReactiveFormsModule para usar [formGroup]
  templateUrl: './registrar-participacion.html',
  styleUrl: './registrar-participacion.css',
})
export class RegistrarParticipacion implements OnInit {
  
  // Datos visuales
  campaniaId: number | null = null;
  campania: Campaigns | null = null;
  pRecoleccionAsociados: Collections[] = [];

  // Formulario Propio
  registroForm!: FormGroup;
  isSubmitting = false;

  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    private fb: FormBuilder, // Para construir el formulario
    private collections: ServCollections, 
    private miServicio: ServParticipaciones
  ) {}

  ngOnInit() {
    this.initForm();
    const paramId = this.route.snapshot.paramMap.get('id');
    if (paramId) {
      this.campaniaId = Number(paramId);
      this.loadData(this.campaniaId);
    }
  }

  initForm() {
    this.registroForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      surname: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]*$')]], // Solo números
      address: ['', [Validators.required]]
    });
  }

  loadData(id: number) {
    this.collections.getCampaignId(id).subscribe(data => this.campania = data);
    this.collections.getCollectionsByCampaingId(id).subscribe(data => this.pRecoleccionAsociados = data);
  }

  onSubmit() {
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    if (!this.campaniaId) return;

    this.isSubmitting = true;
    const nuevaParticipacion: Participaciones= {
      ...this.registroForm.value,
      campaniaId: this.campaniaId
    };

    this.miServicio.addParticipaciones(nuevaParticipacion).subscribe({
      next: () => {
        alert('¡Te has registrado exitosamente!');
        this.router.navigate(['/']); 
      },
      error: (err) => {
        console.error(err);
        this.isSubmitting = false;
        alert('Ocurrió un error al registrar.');
      }
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }
  
}