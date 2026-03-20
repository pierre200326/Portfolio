import { Injectable, signal } from '@angular/core';

export interface PhotoData {
  src: string;
  filename: string;
  date: string;
}

@Injectable({ providedIn: 'root' })
export class PhotoModal {
  isOpen = signal(false);
  current = signal<PhotoData | null>(null);

  open(photo: PhotoData) {
    this.current.set(photo);
    this.isOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.isOpen.set(false);
    this.current.set(null);
    document.body.style.overflow = '';
  }
}