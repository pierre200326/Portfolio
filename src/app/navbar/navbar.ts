import { CommonModule } from '@angular/common';
import { Component, HostListener, inject, signal } from '@angular/core';
import { ContactModalService } from '../services/contact-modal-service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  scrolled = signal(false);
  menuOpen = signal(false);
  contactModal = inject(ContactModalService);

  links = [
    { cmd: 'about', href: 'about' },
    { cmd: 'projects', href: 'projects' },
    { cmd: 'skills', href: 'experience' },
    { cmd: 'mobility', href: 'mobilite' },
  ];

  @HostListener('window:scroll')
  onScroll() { this.scrolled.set(window.scrollY > 20); }

  toggleMenu() { this.menuOpen.update(v => !v); }
  closeMenu() { this.menuOpen.set(false); }
}
