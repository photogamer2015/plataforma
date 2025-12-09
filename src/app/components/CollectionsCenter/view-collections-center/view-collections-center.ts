import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { ServCollections } from '../../../services/serv-collections';
import { Collections } from '../../../Models/collections';

@Component({
  selector: 'app-view-collections-center',
  imports: [CommonModule],
  templateUrl: './view-collections-center.html',
  styleUrl: './view-collections-center.css',
})
export class ViewCollectionsCenter {
  pRecoleccion!: Collections;
  constructor(
    private route: ActivatedRoute, // Para leer la URL
    private router: Router,        // Para volver atrás
    private miServicio: ServCollections
  ) {}
  ngOnInit(){
    const id = this.route.snapshot.paramMap.get('id');
    this.miServicio.getIdCollectionsCenter(Number(id)).subscribe(
      (dato:Collections)=>{
        this.pRecoleccion = dato;
      }
    );
  }
}

