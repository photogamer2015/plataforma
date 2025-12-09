import { Routes } from '@angular/router';
import { CrudCollectionsCenter } from './components/CollectionsCenter/crud-collections-center/crud-collections-center';
import { CollectionsCenter } from './components/CollectionsCenter/collections-center/collections-center';
import { ViewCollectionsCenter } from './components/CollectionsCenter/view-collections-center/view-collections-center';
import { DonacionesCrud } from './components/donaciones/donaciones-crud/donaciones-crud';
import { DonacionesView } from './components/donaciones/donaciones-view/donaciones-view';
//import { ViewCampaignDetail } from './components/CollectionsCenter/view-campaign-detail/view-campaign-detail';
import { RegistrarParticipacion } from './components/participacion/registrar-participacion/registrar-participacion';
import { ViewCampaigns } from './components/campanias/view-campaigns/view-campaigns';

export const routes: Routes = [
    {path:'', redirectTo:'view-campaigns', pathMatch: 'full'}, //redirigir al campaings view
    {path:'crud-collections-center', component:CrudCollectionsCenter},
    {path:'collections-center', component:CollectionsCenter},
    {path:'view-collections-center/:id', component:ViewCollectionsCenter},
    {path:'donaciones-crud', component:DonacionesCrud},
    {path:'donaciones-view/:id', component:DonacionesView},
    {path: 'registrar-participacion/:id', component: RegistrarParticipacion },
    {path:'view-campaigns', component: ViewCampaigns}
];
