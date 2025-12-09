import { Component, ViewChild } from '@angular/core';
import { ServDonaciones } from '../../../services/serv-donaciones';
import { Route, Router } from '@angular/router';
import { Validators } from '@angular/forms';
import { Forms } from '../../shared/forms/forms';
import { CommonModule } from '@angular/common';
import { Tables } from '../../shared/tables/tables';
import { Donacion } from '../../../Models/donaciones';
import { Campaigns } from '../../../Models/campanias';
import { TipoDonacion } from '../../../Models/tipoDonaciones';
import { ModelForms } from '../../../Models/modelForms';
import { Table } from '../../../Models/table';
declare const bootstrap:any;
@Component({
  selector: 'app-donaciones-crud',
  imports: [Forms, CommonModule, Tables],
  templateUrl: './donaciones-crud.html',
  styleUrl: './donaciones-crud.css',
})
export class DonacionesCrud {
  donaciones: Donacion[]=[];
  campanias: Campaigns[]=[];
  tipoDonacion: TipoDonacion[]=[];

  
  editingId: number|null=null;
  modalRef:any;
  pRCopia: any = null;

  @ViewChild('donacionesModal') modalElement!:any;
  traerDonaciones: ModelForms[] = [
    { name: 'campaniaId', label: 'Campaña', type: 'select', options: [], validators: [Validators.required] },
    { name: 'tipoDonacionId', label: 'Tipo de Donación', type: 'select', options: [], validators: [Validators.required] },
    { name: 'cantidad', label: 'Cantidad', type: 'number', validators: [Validators.required] },
    { name: 'fechaDonacion', label: 'Fecha de Donación', type: 'date', validators: [Validators.required] },
    { name: 'active', label: 'Activa', type: 'checkbox', validators: [Validators.requiredTrue] }
  ];


  tableColumns:Table[]=[
    {header:'Campaña', key:'campaniaId', transform: (id) => this.getCampaignsName(id)},
    {header:'Tipo de Donación', key:'tipoDonacionId', transform: (id) => this.getTipoDonacionNombre(id)},
    {header:'Cantidad', key:'cantidad'},
    {header:'Fecha de Donación', key:'fechaDonacion'}
  ]
  constructor(private miServicio:ServDonaciones, private router:Router){}
  ngOnInit(): void {
    this.loadDonaciones();
    this.loadCampanias();
    this.loadTipoDonacion();
  }
  ngAfterViewInit(): void {
    this.modalRef=new bootstrap.Modal(this.modalElement.nativeElement);
  }
  loadDonaciones():void{
    this.miServicio.getDonaciones().subscribe(
      (data:Donacion[])=>{
        this.donaciones=data;
      }
    );
  }
  loadCampanias(): void {
    this.miServicio.getCampanias().subscribe(
      (data: Campaigns[]) => {
        this.campanias = data;
        // Convertir IDs a números y mapear correctamente
        this.traerDonaciones[0].options = this.campanias
          .filter(c => c.active) // Solo campañas activas
          .map(c => ({
            id: Number(c.id),            
            name: c.name
          }));
      }
    )
  }
  loadTipoDonacion(): void {
    this.miServicio.getTipoDonacion().subscribe(
      (data: TipoDonacion[]) => {
        this.tipoDonacion = data;
        // Actualizar las opciones del segundo select
        this.traerDonaciones[1].options = this.tipoDonacion
          .filter(t => t.active) // Solo tipos activos
          .map(t => ({
            id: Number(t.id), // Asegurar que sea número
            name: t.nombre
          }));
      }
    )
  }
  getCampaignsName(campaniaId:number):string{
    const campania=this.campanias.find((c)=> Number (c.id)===Number(campaniaId));
    return campania ? campania.name : 'Desconocida';
  }
  getTipoDonacionNombre(tipoDonancionId:number):string{
    const tipoDonacion=this.tipoDonacion.find((t)=> Number (t.id)===Number(tipoDonancionId));
    return tipoDonacion? tipoDonacion.nombre:"Desconocida";
  }
  openNew(){
    this.editingId=null;
    this.pRCopia=null;
    this.modalRef.show();
  }
  openEdit(donacion:Donacion){
    this.editingId=donacion.id ?? null;
    this.pRCopia=donacion;
    this.modalRef.show();
  }
  closeModal(){
    this.modalRef.hide();
  }
  saveDonacion(data:any){
    // Asegurar que los IDs sean números
    data.campaniaId = Number(data.campaniaId);
    data.tipoDonacionId = Number(data.tipoDonacionId);
    
    if (this.editingId) {
      let donacionUpdate: Donacion = { ...data, id: this.editingId };
      this.miServicio.updateDonacion(donacionUpdate).subscribe(
        () => {
          this.modalRef.hide();
          this.loadDonaciones();
        }
      );
    } else {
      let nuevaDonacion: Donacion = { ...data };
      this.miServicio.addDonacion(nuevaDonacion).subscribe(
        () => {
          this.modalRef.hide();
          this.loadDonaciones();
        }
      );
    }
    this.modalRef.hide();
  }
  delete(donacion:Donacion){
    const confirmar = confirm("¿Quieres eliminar este punto");
    if(confirmar){
      this.miServicio.deleteDonacion(donacion.id!).subscribe(
        ()=>{
          this.loadDonaciones();
        }
      );
    }
  }
  view(id:number|undefined){
    this.router.navigate(['/donaciones-view/',id]);
  }
}
