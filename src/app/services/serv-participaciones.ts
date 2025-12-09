import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Participaciones} from '../Models/participaciones';
import { Campaigns } from '../Models/campanias';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ServParticipaciones {
   private participacionUrl="http://localhost:3000/participaciones";
   private campaniaUrl="http://localhost:3000/campanias";

    constructor(private http:HttpClient){}

     getParticipaciones():Observable<Participaciones[]>{
    return this.http.get<Participaciones[]>(this.participacionUrl);
  }
  getCampaigns():Observable<Campaigns[]>{
    return this.http.get<Campaigns[]>(this.campaniaUrl);
  }
  updateParticipaciones(participacion: Participaciones): Observable<Participaciones>{
    const urlUpdate = `${this.participacionUrl}/${participacion.id}`;
    return this.http.put<Participaciones>(urlUpdate, participacion);
  }
  deleteParticipaciones(id:number):Observable<void>{
    const urlDelete = `${this.participacionUrl}/${id}`;
    return this.http.delete<void>(urlDelete);
  }
  addParticipaciones(participacion: Participaciones): Observable<Participaciones>{
    return this.http.post<Participaciones>(this.participacionUrl, participacion);
  }
  searchParticipaciones(name: string):Observable<Participaciones[]>{
    return this.http.get<Participaciones[]>(this.participacionUrl)
    .pipe(
      map(
      (participacion) => participacion.filter(c => c.name.toLowerCase().includes(name.toLowerCase()))
    ));
  }
  getIdParticipaciones(id:number):Observable<Participaciones>{
    return this.http.get<Participaciones>(`${this.participacionUrl}/${id}`);
  }
    getParticipacionesByCampaingId(campaniaId: number):Observable<Participaciones[]>{
    return this.http.get<Participaciones[]>(`${this.participacionUrl}?campaniaId=${campaniaId}`);
  }
  getCampaignId(id: number):Observable<Campaigns>{
    return this.http.get<Campaigns>(`${this.campaniaUrl}/${id}`);
  }
}
