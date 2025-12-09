import { Component, ElementRef, ViewChild } from '@angular/core';
import { HttpBackend } from '@angular/common/http';
import { FormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Route, Router } from '@angular/router';
import { Forms } from '../../shared/forms/forms';
import { Tables } from '../../shared/tables/tables';
import { Collections } from '../../../Models/collections';
import { Campaigns } from '../../../Models/campanias';
import { ModelForms } from '../../../Models/modelForms';
import { Table } from '../../../Models/table';
import { ServCollections } from '../../../services/serv-collections';
declare const bootstrap: any;
@Component({
  selector: 'app-crud-collections-center',
  imports: [Forms, CommonModule, Tables],
  templateUrl: './crud-collections-center.html',
  styleUrl: './crud-collections-center.css',
})
export class CrudCollectionsCenter {
  pRecolecion: Collections[]=[];
  campaigns: Campaigns []=[];
  isEditing: number | null = null;
  modalRef: any;
  pRCopia: any = null;
  @ViewChild('collectionsCentersModal') modalElement!: ElementRef;
  traerCollecciones: ModelForms[]=[
    {name: 'nombreLugar', label:'Nombre del Lugar', type:'text', validators:[]},
    {name: 'ciudad', label:'Ciudad', type:'text', validators:[]},
    {name:'direccion', label:'Direccion', type:'text', validators:[]},
    {name:'codigoPostal', label:'Código Postal', type:'text', validators:[]},
    {name: 'horarioAtencion', label:'Horarios', type:'text', validators:[]},
    {name:'telefonoContacto', label:"Telefóno", type:'text', validators:[]},
    {name: 'instruccionesAdicionales', label:'Instrucciones', type:'text', validators:[]},
    {name: 'campaniaId', label:"Campaña Asociada", type:'select', options:[], validators:[]},
    {name: 'estado', label:'Punto Activo', type:'checkbox'}
  ]
  tableColumns: Table [] =[
    {header: 'Nombre', key:'nombreLugar'},
    {header:'Ciudad', key:'ciudad'},
    {header:'Direccion', key:'direccion'},
    {header:'Estado', key:'estado', type:'boolean'},
    {header:'Campaña Asociada', key:'campaniaId', transform: (id) => this.getCampaignsName(id)}
  ];

  constructor(private miServicio:ServCollections, private router: Router){}
  ngOnInit():void{
    this.loadCampaigns();
  }
  ngAfterViewInit(){
    this.modalRef = new bootstrap.Modal(this.modalElement.nativeElement);
  }
  loadRecoleccion():void{
    this.miServicio.getCollectionsCenter().subscribe(
      (data:Collections[])=>{
        this.pRecolecion = data;
      }
    );
  }
   loadCampaigns():void{
    this.miServicio.getCampaigns().subscribe(
      (data:Campaigns[])=>{
        this.campaigns = data;
        const traerCampanias = this.traerCollecciones.find(
          f=> f.name === 'campaniaId'
        );
        if(traerCampanias){
          traerCampanias.options = data.map(
            tc=> (
              {id: tc.id, name: tc.name}
            )
          );
        }
        this.loadRecoleccion();
      }
    );
  }
    getCampaignsName(campaniaId: number):string{
    const camp = this.campaigns.find(
      (c)=> Number(c.id)===Number(campaniaId)
    );
    return camp? camp.name: "Sin campaña asociada";
  }
  openNew(){
    this.isEditing=null;
    this.pRCopia=null;
    this.modalRef.show();
  }
    openEdit(pRecolecion: Collections){
    this.isEditing= pRecolecion.id ?? null;
    this.pRCopia = pRecolecion;
    this.modalRef.show();
  }
  closeModal(){
    this.modalRef.hide();
  }
  saveCollectionsCenter(data:any){
    data.campaniaId = Number(data.campaniaId);
    if(this.isEditing){
      let pRecoleccionUpdate: Collections = {...data, id: this.isEditing};
      this.miServicio.updateCollectionsCenter(pRecoleccionUpdate).subscribe(
      ()=>{
          this.modalRef.hide();
        this.loadRecoleccion();
      }
      );
    }else{
      let pRcoleccion: Collections ={...data};
      this.miServicio.addCollectionsCenter(pRcoleccion).subscribe(
      ()=>{
        this.modalRef.hide();
        this.loadRecoleccion();
      }
      )
    }
    this.closeModal();
  }
  delete(pRecoleccion: Collections){
    const confirmar = confirm("¿Quieres eliminar este punto");
    if(confirmar){
      this.miServicio.deleteCollectionsCenter(pRecoleccion.id!).subscribe(
        ()=>{
          this.loadRecoleccion();
        }
      );
    }
  }
  view(id: number | undefined){
    this.router.navigate(['/view-collections-center/', id]);
  }
}
