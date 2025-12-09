import { Component } from '@angular/core';
import { Collections } from '../../../Models/collections';
import { Campaigns } from '../../../Models/campanias';
import { ServCollections } from '../../../services/serv-collections';

@Component({
  selector: 'app-collections-center',
  imports: [],
  templateUrl: './collections-center.html',
  styleUrl: './collections-center.css',
})
export class CollectionsCenter {
 pRecolecion: Collections[] = [];
  pRCopia: Collections []=[];
  campaigns: Campaigns [] = [];
  constructor(private miServicio:ServCollections){
  }
  ngOnInit():void{
    this.loadCampaigns();
  }
  loadRecoleccion():void{
    this.miServicio.getCollectionsCenter().subscribe(
      (data:Collections[])=>{
        this.pRecolecion = data;
        this.pRCopia = [...data];
      }
    );
  }
  loadCampaigns():void{
    this.miServicio.getCampaigns().subscribe(
      (data:Campaigns[])=>{
        this.campaigns = data;
        this.loadRecoleccion();
      }
    )
  }
  getCampaignsName(campaniaId: number):string{
    const camp = this.campaigns.find(
      (c)=> Number(c.id)===Number(campaniaId)
    );
    return camp? camp.name: "Sin campaña asociada";
  }
    search(busq: HTMLInputElement){
    let parametro = busq.value.toLowerCase();
    if(!parametro){
      this.pRecolecion = [...this.pRCopia];
      return;
    }
    const filtrar = this.campaigns
    .filter(c=> c.name.toLowerCase().includes(parametro))
    .map(c=> Number(c.id));
    this.pRecolecion = this.pRCopia
    .filter(pr =>filtrar.includes(Number(pr.campaniaId)));
  }
}
