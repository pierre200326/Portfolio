import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, PLATFORM_ID, QueryList, ViewChildren } from '@angular/core';
import { AnimateOnScroll } from '../services/animate-on-scroll';

export interface Project {
  slug: string;
  title: string;
  description: string;
  details: string;
  tags: string[];
  year: string;
  featured?: boolean;
  repo?: string;
  live?: string;
}

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements AfterViewInit {

  @ViewChildren('projectCard')
  cards!: QueryList<ElementRef<HTMLElement>>;

  private aos = inject(AnimateOnScroll);
  private platId = inject(PLATFORM_ID);

  openSlug: string | null = null;

  toggle(slug: string) {
    this.openSlug = this.openSlug === slug ? null : slug;
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platId)) {
      // Petit délai pour laisser le DOM se stabiliser
      setTimeout(() => {
        const els = this.cards.map(c => c.nativeElement);
        this.aos.observe(els);
      }, 100);
    }
  }

  projects: Project[] = [
    {
      slug: 'historydle',
      title: 'Historydle',
      description: 'Jeux Web full-stack de devinette',
      details: "Historydle est un site de jeu sur lequel l'utilisateur devra tenter de trouver un personnage historique chaque jour pour différents jeux.",
      tags: ['Java', 'Spring-Boot', 'MySQL'],
      year: '2024',
      featured: true,
      repo: 'https://github.com/pierre200326/Historydle',
    },
    {
      slug: 'digital-hub',
      title: 'TM Concept Digital Hub',
      description: 'Application Web pour les étudiants et les professionels',
      details: "TM Concept Digital Hub est une platform en ligne visant à aider les étudiants et renforcer le système économique de TM Concept",
      tags: ['Angular', 'Java', 'Spring-Boot', 'NeonDB', 'Google-Cloud-Platform', 'Vercel'],
      year: '2026',
      featured: true,
      repo: 'https://github.com/pierre200326/PFE-Digital-Hub-frontend',
    },
    {
      slug: 'projet justice restaurative',
      title: 'Projet Justice Restaurative',
      description: "Sites Web en partenariat avec l'IFJR",
      details: "Site Web développé dans le but d'améliorer la visibilité des informations et formations relatives à la justice restaurative.",
      tags: ['HTML', 'CSS', 'PHP', 'JS'],
      year: '2023',
      repo: 'https://github.com/pierre200326/Projet-Justice-Restaurative',
    },
    {
      slug: 'legumz',
      title: 'Legumz',
      description: 'Site de rencontre',
      details: "Parodie d'un site de rencontre ou l'on doit choisir un légume pour rencontrer la bonne personne",
      tags: ['HTML', 'CSS', 'PHP', 'JS', 'MySQL'],
      year: '2023',
      repo: 'https://gitlab.etude.cy-tech.fr/cuyalaanto/legumz',
    },
    {
      slug: 'projet-meteo',
      title: 'Projet Météo',
      description: "Application de tri météorologiques",
      details: "Programme de traitement de données météorologiques conservés dans un csv. Il peut vous permettre de choisir certaines informations de ce csv, et d'y appliquer des filtres de tri afin de réaliser un graph de ces données.",
      tags: ['C', 'Bash'],
      year: '2022',
      repo: 'https://gitlab.etude.cy-tech.fr/cuyalaanto/rip-n-1',
    },
  ];

  get featured() { return this.projects.filter(p => p.featured); }
  get others() { return this.projects.filter(p => !p.featured); }
}
