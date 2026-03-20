import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { ContactModal } from './contact-modal/contact-modal';
import { Photo } from './photo/photo';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, ContactModal, Photo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
