import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule, RouterOutlet } from '@angular/router';
import { CollectionsCenter } from './components/CollectionsCenter/collections-center/collections-center';
import { Forms } from './components/shared/forms/forms';

@Component({
  selector: 'app-root',
    imports: [RouterOutlet, CollectionsCenter, RouterLink, RouterLinkActive, RouterModule, Forms],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('plataforma');
}
