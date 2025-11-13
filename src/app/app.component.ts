import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PhotosComponent } from './photos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PhotosComponent],
  template: `<div class="container">
  <div class="app-header">
    <div class="brand">
      <div class="logo">TP</div>
      <div>
        <div class="h1">TP Angular - Photos</div>
        <div class="small"></div>
      </div>
    </div>
    <div class="controls">
      <button class="btn btn-ghost" (click)="refresh()">Refresh</button>
      <button class="btn btn-primary" (click)='openAdd()'>+ Agregar foto</button>
    </div>
  </div>

  <div class="card-panel">
    <app-photos></app-photos>
  </div>
</div>`
})
export class AppComponent {
  refresh(){ location.reload(); }
  openAdd(){ window.scrollTo({top:0, behavior:'smooth'}); }
}
