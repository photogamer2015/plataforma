import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ServDonaciones } from '../../../services/serv-donaciones';
import { Donacion } from '../../../Models/donaciones';
import { Campaigns } from '../../../Models/campanias';
import { TipoDonacion } from '../../../Models/tipoDonaciones';


@Component({
  selector: 'app-donaciones-view',
  imports: [CommonModule],
  templateUrl: './donaciones-view.html',
  styleUrl: './donaciones-view.css',
})
export class DonacionesView {
  donacion: Donacion | null = null;
  campaniaTitulo: string = 'Cargando...';
  tipoDonacionNombre: string = 'Cargando...';
  loading: boolean = true;
  
  campanias: Campaigns[] = [];
  tiposDonacion: TipoDonacion[] = [];

  constructor(
    private miservicio: ServDonaciones,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Cargar datos de apoyo primero
    this.loadCampanias();
    this.loadTiposDonacion();
    
    const id = this.route.snapshot.paramMap.get('id');
    this.miservicio.getDonacionesPorId(String(id)).subscribe(
      (dato: Donacion) => {
        this.donacion = dato;
        this.setNames();
        this.loading = false;
      }
    );
  }

  loadCampanias(): void {
    this.miservicio.getCampanias().subscribe(
      (data: Campaigns[]) => {
        this.campanias = data;
        this.setNames();
      }
    );
  }

  loadTiposDonacion(): void {
    this.miservicio.getTipoDonacion().subscribe(
      (data: TipoDonacion[]) => {
        this.tiposDonacion = data;
        this.setNames();
      }
    );
  }

  setNames(): void {
    if (this.donacion && this.campanias.length > 0 && this.tiposDonacion.length > 0) {
      // Encontrar campaña
      const campania = this.campanias.find(c => Number(c.id) === Number(this.donacion?.campaniaId));
      this.campaniaTitulo = campania ? campania.name : 'Campaña desconocida';
      
      // Encontrar tipo de donación
      const tipoDonacion = this.tiposDonacion.find(t => Number(t.id) === Number(this.donacion?.tipoDonacionId));
      this.tipoDonacionNombre = tipoDonacion ? tipoDonacion.nombre : 'Tipo desconocido';
    }
  }
  
  volver() {
    this.router.navigate(['/donaciones-crud/']); // Ajusta la ruta según tu configuración
  }
}