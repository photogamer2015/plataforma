import { Component } from '@angular/core';
import { ServCampaigns } from '../../../services/serv-campaigns';
import { Campaigns } from '../../../Models/campanias';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-view-campaigns',
  imports: [CommonModule, RouterLink],
  templateUrl: './view-campaigns.html',
  styleUrl: './view-campaigns.css',
})
export class ViewCampaigns {
  campaigns: Campaigns[] =[];
 constructor(private miServicio:ServCampaigns){
  }
  ngOnInit():void{
    this.loadCampaigns();
  }
  loadCampaigns():void{
    this.miServicio.getCampaigns().subscribe(
      (data:Campaigns[])=>{
        this.campaigns = data;
      }
    )
  }
  getCampaignsName(campaniaId: number):string{
    const camp = this.campaigns.find(
      (c)=> Number(c.id)===Number(campaniaId)
    );
    return camp? camp.name: "Sin campaña asociada";
  }


}
