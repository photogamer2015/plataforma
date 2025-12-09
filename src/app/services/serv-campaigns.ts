import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Campaigns } from '../Models/campanias';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ServCampaigns {
   private campaignsUrl = "http://localhost:3000/campanias";
  constructor(private http:HttpClient){}
  getCampaigns():Observable<Campaigns[]>{
    return this.http.get<Campaigns[]>(this.campaignsUrl);
  }

  getCampaignId(id: number):Observable<Campaigns>{
    return this.http.get<Campaigns>(`${this.campaignsUrl}/${id}`);
  }
}

