import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Collections } from '../Models/collections';
import { map, Observable } from 'rxjs';
import { Campaigns } from '../Models/campanias';

@Injectable({
  providedIn: 'root',
})
export class ServCollections {
   private collectionsUrl = "http://localhost:3000/collections";
   private campaignsUrl = "http://localhost:3000/campanias";
  constructor(private http:HttpClient){}
  getCollectionsCenter():Observable<Collections[]>{
    return this.http.get<Collections[]>(this.collectionsUrl);
  }
  getCampaigns():Observable<Campaigns[]>{
    return this.http.get<Campaigns[]>(this.campaignsUrl);
  }
  updateCollectionsCenter(recoleccion: Collections): Observable<Collections>{
    const urlUpdate = `${this.collectionsUrl}/${recoleccion.id}`;
    return this.http.put<Collections>(urlUpdate, recoleccion);
  }
  deleteCollectionsCenter(id:number):Observable<void>{
    const urlDelete = `${this.collectionsUrl}/${id}`;
    return this.http.delete<void>(urlDelete);
  }
  addCollectionsCenter(recoleccion: Collections): Observable<Collections>{
    return this.http.post<Collections>(this.collectionsUrl, recoleccion);
  }
  searchCollectionsCenter(name: string):Observable<Campaigns[]>{
    return this.http.get<Campaigns[]>(this.campaignsUrl)
    .pipe(
      map(
      (campanias) => campanias.filter(c => c.name.toLowerCase().includes(name.toLowerCase()))
    ));
  }
  getIdCollectionsCenter(id:number):Observable<Collections>{
    return this.http.get<Collections>(`${this.collectionsUrl}/${id}`);
  }
    getCollectionsByCampaingId(campaniaId: number):Observable<Collections[]>{
    return this.http.get<Collections[]>(`${this.collectionsUrl}?campaniaId=${campaniaId}`);
  }
  getCampaignId(id: number):Observable<Campaigns>{
    return this.http.get<Campaigns>(`${this.campaignsUrl}/${id}`);
  }
}
