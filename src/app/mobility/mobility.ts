import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, PLATFORM_ID, QueryList, ViewChildren } from '@angular/core';
import { AnimateOnScroll } from '../services/animate-on-scroll';
import { PhotoModal } from '../services/photo-modal';

export interface Photo {
  id: number;
  filename: string;
  src: string;
  date: string;
  size: string;
}

@Component({
  selector: 'app-mobility',
  imports: [CommonModule],
  templateUrl: './mobility.html',
  styleUrl: './mobility.css',
})
export class Mobility implements AfterViewInit {

  @ViewChildren('photoCard')
  photoCards!: QueryList<ElementRef<HTMLElement>>;

  private aos = inject(AnimateOnScroll);
  private platId = inject(PLATFORM_ID);
  private photoModal = inject(PhotoModal);

  openId: number | null = null;

  toggle(photo: Photo) {
    this.photoModal.open({
      src: photo.src,
      filename: photo.filename,
      date: photo.date,
    });
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platId)) {
      setTimeout(() => {
        const els = this.photoCards.map(c => c.nativeElement);
        this.aos.observe(els);
      }, 100);
    }
  }

  // ── Remplace src par tes vraies photos ──
  // Met tes images dans src/assets/mobility/
  // et référence-les comme '/assets/mobility/nom.jpg'
  photos: Photo[] = [
    {
      id: 1,
      filename: 'soupe.jpg',
      src: 'IMG_0334.jpeg',
      date: '2025-05-04',
      size: '2.4 MB',
    },
    {
      id: 2,
      filename: 'chemin.jpg',
      src: 'IMG_0338.jpeg',
      date: '2025-05-04',
      size: '3.1 MB',
    },
    {
      id: 3,
      filename: 'place.jpeg',
      src: 'IMG_0398.jpeg',
      date: '2025-4-02',
      size: '1.8 MB',
    },
    {
      id: 4,
      filename: 'vilnius.jpg',
      src: 'IMG_0394.jpeg',
      date: '2025-2-15',
      size: '2.9 MB',
    },
    {
      id: 5,
      filename: 'briar.jpg',
      src: 'image1.jpeg',
      date: '2025-2-05',
      size: '4.2 MB',
    },
    {
      id: 6,
      filename: 'pablo.jpg',
      src: 'IMG_0362.jpeg',
      date: '2025-2-05',
      size: '3.6 MB',
    },
  ];

  openIdPoland: number | null = null;

  togglePoland(photo: Photo) {
    this.photoModal.open({
      src: photo.src,
      filename: photo.filename,
      date: photo.date,
    });
  }


  photosPoland: Photo[] = [
    {
      id: 1,
      filename: 'the-white-pavilion1.jpg',
      src: 'IMG_0451.jpeg',
      date: '2025-05-25',
      size: '2.1 MB',
    },
    {
      id: 2,
      filename: 'statue.jpg',
      src: 'IMG_0453.jpeg',
      date: '2025-05-25',
      size: '3.0 MB',
    },
    {
      id: 3,
      filename: 'ecureuil.jpg',
      src: 'IMG_0457.jpeg',
      date: '2025-05-25',
      size: '2.7 MB',
    },
    {
      id: 4,
      filename: 'marie_curie.jpg',
      src: 'IMG_0481.jpeg',
      date: '2025-05-25',
      size: '2.1 MB',
    },
    {
      id: 5,
      filename: 'the-white-pavilion2.jpg',
      src: 'IMG_1370.jpeg',
      date: '2025-05-25',
      size: '3.0 MB',
    },
    {
      id: 6,
      filename: 'parc.jpg',
      src: 'IMG_1378.jpeg',
      date: '2025-05-25',
      size: '2.7 MB',
    },
  ];

}