import { Component, HostListener, inject } from '@angular/core';
import { PhotoModal } from '../services/photo-modal';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-photo',
  imports: [CommonModule],
  templateUrl: './photo.html',
  styleUrl: './photo.css',
})
export class Photo {
  modal = inject(PhotoModal);

  @HostListener('document:keydown.escape')
  onEscape() { this.modal.close(); }

  onOverlay(e: MouseEvent) {
    if ((e.target as HTMLElement).classList.contains('overlay')) {
      this.modal.close();
    }
  }
}
