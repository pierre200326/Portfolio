import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, inject, OnInit, PLATFORM_ID, signal, ViewChild } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})

export class Hero implements OnInit {

  @ViewChild('termBody', { static: true })
  termBody!: ElementRef<HTMLDivElement>;

  private platformId = inject(PLATFORM_ID);

  private script = [
    { type: 'cmd', text: 'whoami' },
    { type: 'output', text: 'Pierre Nichèle', css: 't-green' },
    { type: 'empty' },

    { type: 'cmd', text: 'cat about.txt' },
    { type: 'output', text: '', css: 't-muted', ascii: true },
    { type: 'output', text: '  ██╗███╗   ██╗ ██████╗ ███████╗███╗   ██╗██╗███████╗██╗   ██╗██████╗ ', css: 't-green ing', ascii: true },
    { type: 'output', text: '  ██║████╗  ██║██╔════╝ ██╔════╝████╗  ██║██║██╔════╝██║   ██║██╔══██╗', css: 't-green ing', ascii: true },
    { type: 'output', text: '  ██║██╔██╗ ██║██║  ███╗█████╗  ██╔██╗ ██║██║█████╗  ██║   ██║██████╔╝', css: 't-green ing', ascii: true },
    { type: 'output', text: '  ██║██║╚██╗██║██║   ██║██╔══╝  ██║╚██╗██║██║██╔══╝  ██║   ██║██╔══██╗', css: 't-green ing', ascii: true },
    { type: 'output', text: '  ██║██║ ╚████║╚██████╔╝███████╗██║ ╚████║██║███████╗╚██████╔╝██║  ██║', css: 't-green ing', ascii: true },
    { type: 'output', text: '  ╚═╝╚═╝  ╚═══╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝╚═╝╚══════╝ ╚═════╝ ╚═╝  ╚═╝', css: 't-green ing', ascii: true },
    { type: 'output', text: '', css: 't-muted', ascii: true },
    { type: 'output', text: '  ┌─────────────────────────────────────────────────┐', css: 't-muted', ascii: true },
    { type: 'output', text: '  │  Ingénieur Informatique · Logiciel & Web        │', css: 't-accent', ascii: true },
    { type: 'output', text: '  │  Passionné par les systèmes bien construits     │', css: 't-dim', ascii: true },
    { type: 'output', text: '  └─────────────────────────────────────────────────┘', css: 't-muted', ascii: true },
    { type: 'empty' },


    { type: 'cmd', text: 'cat status.json' },
    { type: 'output', text: '{', css: 't-muted' },
    { type: 'output', text: '  "disponible" : true,', css: 't-accent' },
    { type: 'output', text: '  "remote"     : true,', css: 't-green' },
    { type: 'output', text: '  "étude" : "Bac + 5",', css: 't-dim' },
    { type: 'output', text: '  "café"       : "∞"', css: 't-dim' },
    { type: 'output', text: '}', css: 't-muted' },
    { type: 'empty' },

    { type: 'prompt' },
  ];

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.runScript();
    }
  }

  private async runScript() {
    const el = this.termBody.nativeElement;

    for (const step of this.script) {

      if (step.type === 'empty') {
        el.appendChild(this.makeLine('&nbsp;'));
        await this.wait(120);
        continue;
      }

      if (step.type === 'prompt') {
        const line = this.makeLine('');
        line.innerHTML = this.promptHTML() + '<span class="cursor"></span>';
        el.appendChild(line);
        el.scrollTop = el.scrollHeight;
        break;
      }

      if (step.type === 'cmd') {
        const line = this.makeLine('');
        line.innerHTML = this.promptHTML() + '<span class="cursor"></span>';
        el.appendChild(line);
        await this.wait(500);

        let typed = '';
        for (const char of (step.text ?? '')) {
          typed += char;
          line.innerHTML = this.promptHTML()
            + `<span>${typed}</span>`
            + '<span class="cursor"></span>';
          el.scrollTop = el.scrollHeight;
          await this.wait(55 + Math.random() * 35);
        }

        line.innerHTML = this.promptHTML() + `<span>${typed}</span>`;
        await this.wait(220);
        continue;
      }

      if (step.type === 'output') {
        // ← On utilise <pre> au lieu de <div> pour les lignes ASCII art
        const isAscii = step.ascii === true;
        const line = isAscii ? document.createElement('pre') : this.makeLine('');
        line.className = isAscii ? 'line-pre' : 'line';

        const span = document.createElement('span');
        if (step.css) span.className = step.css;
        line.appendChild(span);
        el.appendChild(line);

        // Les lignes ASCII apparaissent d'un coup (pas de typewriter)
        if (isAscii) {
          span.textContent = step.text ?? '';
          el.scrollTop = el.scrollHeight;
          await this.wait(40);
        } else {
          let txt = '';
          for (const char of (step.text ?? '')) {
            txt += char;
            span.textContent = txt;
            el.scrollTop = el.scrollHeight;
            await this.wait(16);
          }
          await this.wait(30);
        }
        continue;
      }
    }
  }

  private promptHTML(): string {
    return `<span class="t-path">~/portfolio</span>`
      + `<span class="t-branch"> git:(main)</span>`
      + `<span class="t-arrow"> ❯ </span>`;
  }

  private makeLine(html: string): HTMLElement {
    const div = document.createElement('div');
    div.className = 'line';
    div.innerHTML = html;
    return div;
  }

  private wait(ms: number): Promise<void> {
    return new Promise(r => setTimeout(r, ms));
  }
}