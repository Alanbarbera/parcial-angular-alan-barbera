import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

interface Photo { id?: number; albumId: number; title: string; url: string; thumbnailUrl?: string; }

@Component({
  selector: 'app-photos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './photos.component.html'
})
export class PhotosComponent implements OnInit {
  API = 'https://jsonplaceholder.typicode.com/photos';
  photos: Photo[] = [];
  newPhoto: Photo = { albumId: 1, title: '', url: '' };
  loading = false;
  showModal = false;
  editingPhoto: Photo | null = null;

  constructor(private http: HttpClient){}

  ngOnInit(): void {
    this.loadPhotos();
  }

  loadPhotos(){
    this.loading = true;
    this.http.get<Photo[]>(`${this.API}?_limit=12`).subscribe({
      next: data => { this.photos = data; this.loading = false; },
      error: err => { console.error(err); this.loading = false; }
    });
  }

  add(){
    if(!this.newPhoto.title || !this.newPhoto.url) {
      alert('Completá título y URL antes de agregar.');
      return;
    }
    const toCreate = {...this.newPhoto, thumbnailUrl: this.newPhoto.url};
    this.http.post<Photo>(this.API, toCreate).subscribe({
      next: created => { this.photos.unshift({...toCreate, id: (created && created.id) ? created.id : Date.now()}); this.newPhoto = {albumId:1,title:'',url:''}; },
      error: err => { console.error(err); alert('Error al agregar.'); }
    });
  }

  openEdit(p: Photo){ this.editingPhoto = {...p}; this.showModal = true; }
  closeModal(){ this.showModal = false; this.editingPhoto = null; }

  saveEdit(){
    if(!this.editingPhoto) return;
    if(!this.editingPhoto.id) { alert('Foto inválida'); return; }
    this.http.put(`${this.API}/${this.editingPhoto.id}`, this.editingPhoto).subscribe({
      next: () => { this.photos = this.photos.map(x => x.id === this.editingPhoto!.id ? this.editingPhoto! : x); this.closeModal(); },
      error: () => { this.photos = this.photos.map(x => x.id === this.editingPhoto!.id ? this.editingPhoto! : x); this.closeModal(); }
    });
  }

  delete(p: Photo){
    if(!p.id) return;
    if(!confirm('Eliminar esta foto?')) return;
    this.http.delete(`${this.API}/${p.id}`).subscribe({
      next: () => this.photos = this.photos.filter(x => x.id !== p.id),
      error: () => this.photos = this.photos.filter(x => x.id !== p.id)
    });
  }
}
