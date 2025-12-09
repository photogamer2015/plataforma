import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Donacion } from '../Models/donaciones';
import { Campaigns } from '../Models/campanias';
import { TipoDonacion } from '../Models/tipoDonaciones';


@Injectable({
  providedIn: 'root',
})
export class ServDonaciones {
  private donacionUrl="http://localhost:3000/donaciones";
  private campaniaUrl="http://localhost:3000/campanias";
  private tipoDonacionUrl="http://localhost:3000/tipoDonacion";

  constructor(private http:HttpClient){
  }

  getDonaciones():Observable<Donacion[]>{
    return this.http.get<Donacion[]>(this.donacionUrl);
  }
  getCampanias():Observable<Campaigns[]>{
    return this.http.get<Campaigns[]>(this.campaniaUrl);
  }
  getTipoDonacion():Observable<TipoDonacion[]>{
    return this.http.get<TipoDonacion[]>(this.tipoDonacionUrl);
  }

  getDonacionesActivas():Observable<Donacion[]>{
    return this.http.get<Donacion[]>(this.donacionUrl)
    .pipe(map(
      (donaciones)=>donaciones.filter(d=>d.active===true)
    ));
  }

  getDonacionesPorId(id:string):Observable<Donacion>{
    return this.http.get<Donacion>(`${this.donacionUrl}/${id}`)
  }

  addDonacion(donacion:Donacion):Observable<Donacion>{
    return this.http.post<Donacion>(this.donacionUrl,donacion);
  }

  updateDonacion(donacion:Donacion):Observable<Donacion>{
    const urlDonacionEditar=`${this.donacionUrl}/${donacion.id}`;
    return this.http.put<Donacion>(urlDonacionEditar, donacion); // Usa urlDonacionEditar aquí
  }

  deleteDonacion(id:number):Observable<void>{
    //peticion con put para editar datos
    const urlDonacionEliminar=`${this.donacionUrl}/${id}`;//http://localhost:300/pelis/3
    return this.http.delete<void>(urlDonacionEliminar);
  }
}
