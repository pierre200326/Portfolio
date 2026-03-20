import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, effect, ElementRef, HostListener, inject, PLATFORM_ID, ViewChild } from '@angular/core';
import { ContactModalService } from '../services/contact-modal-service';

@Component({
  selector: 'app-contact-modal',
  imports: [CommonModule],
  templateUrl: './contact-modal.html',
  styleUrl: './contact-modal.css',
})
export class ContactModal {
  modal = inject(ContactModalService);

  @HostListener('document:keydown.escape')
  onEscape() { this.modal.close(); }

  onOverlay(e: MouseEvent) {
    if ((e.target as HTMLElement).classList.contains('overlay')) {
      this.modal.close();
    }
  }
}