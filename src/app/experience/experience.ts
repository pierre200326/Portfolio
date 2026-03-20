import { CommonModule, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, PLATFORM_ID, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { AnimateOnScroll } from '../services/animate-on-scroll';

interface Skill { name: string; }
export interface SkillCategory { category: string; items: Skill[]; }

export interface Experiences {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  description: string;
  tags: string[];
  current?: boolean;
}

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience implements AfterViewInit {

  @ViewChildren('expCard')
  expCards!: QueryList<ElementRef<HTMLElement>>;

  @ViewChild('skillsBlock')
  skillsBlock!: ElementRef<HTMLElement>;

  private aos = inject(AnimateOnScroll);
  private platId = inject(PLATFORM_ID);

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platId)) {
      setTimeout(() => {
        // Anime les cartes d'expérience
        const cards = this.expCards.map(c => c.nativeElement);
        this.aos.observe(cards);

        // Anime les blocs de skills
        const skillBlocks = Array.from(
          this.skillsBlock.nativeElement.querySelectorAll<HTMLElement>('.skill-block')
        );
        this.aos.observe(skillBlocks);
      }, 100);
    }
  }

  // ── Helpers pour les dots ──
  getDots(level: number): boolean[] {
    return Array.from({ length: 5 }, (_, i) => i < level);
  }

  getLevelLabel(level: number): string {
    const labels: Record<number, string> = {
      1: 'débutant',
      2: 'basique',
      3: 'avancé',
      4: 'expert',
      5: 'maître',
    };
    return labels[level] ?? '';
  }

  // ══ TES DONNÉES — modifie ici ══

  skills: SkillCategory[] = [
    {
      category: 'Frontend',
      items: [
        { name: 'Angular' },
        { name: 'TypeScript' },
        { name: 'CSS' },
        { name: 'HTML' },
        { name: 'JavaScript' },
        { name: 'Babylon.js' },
      ]
    },
    {
      category: 'Backend',
      items: [
        { name: 'C' },
        { name: 'Java' },
        { name: 'Python' },
        { name: 'Rust' },
        { name: 'REST API' },
        { name: 'PHP' },
        { name: 'R' },
      ]
    },
    {
      category: 'Base de données',
      items: [
        { name: 'PostgreSQL' },
        { name: 'MongoDB' },
        { name: 'MySql' },
      ]
    },
    {
      category: 'DevOps & Outils',
      items: [
        { name: 'Docker' },
        { name: 'Git' },
        { name: 'CI/CD' },
        { name: 'Linux' },
        { name: 'Kubernetes' },
        { name: 'AWS' },
        { name: 'Google Cloud Platform' },
      ]
    },
  ];

  experiences: Experiences[] = [
    {
      id: 'EXP-003',
      role: 'Développeur DevOps / Kubernetes',
      company: 'CS GROUP',
      period: '2026 — Présent',
      location: 'Toulouse, France',
      type: 'Stage',
      description: "Développement d'un Orchestrateur qui a pour but de communiquer avec un satellite.",
      tags: ['Rust', 'Kubernetes', 'PostgreSQL', 'Docker', 'AWS'],
      current: true,
    },
    {
      id: 'EXP-002',
      role: 'Développeur Full-Stack',
      company: 'Sticker Label',
      period: '2024',
      location: 'Pau, France',
      type: 'Stage',
      description: "Réalisation de projets web pour l'entreprise Sticker Label",
      tags: ['PHP', 'HTML', 'MySQL', 'CSS', 'JavaScript'],
      current: false,
    },
    {
      id: 'EXP-001',
      role: 'Développeur Junior',
      company: 'NoCoffee',
      period: '2018',
      location: 'Toulouse, France',
      type: 'Stage',
      description: "Observation des méthodes de travail d'une entreprise informatique dans un environnement ",
      tags: ['Angular', 'Java Spring', 'Oracle DB'],
      current: false,
    },
  ];
}
