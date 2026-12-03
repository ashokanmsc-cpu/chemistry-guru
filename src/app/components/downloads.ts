import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../core/translate.pipe';
import { RevealDirective } from '../shared/reveal.directive';
import { DOWNLOADS } from '../data/downloads';
import { DownloadCard } from './download-card';

@Component({
  selector: 'app-downloads',
  imports: [TranslatePipe, RevealDirective, RouterLink, DownloadCard],
  host: { style: 'display:contents' },
  template: `
    <section class="section downloads" id="downloads">
      <div class="wrap">
        <div class="section-head" appReveal>
          <div>
            <div class="kicker">{{ 'dl.kicker' | t }}</div>
            <h2>{{ 'dl.title' | t }}</h2>
            <p>{{ 'dl.text' | t }}</p>
          </div>
        </div>
        <div class="download-grid" appReveal>
          @for (item of items; track item.file) {
            <article [appDownloadCard]="item"></article>
          }
        </div>
        <div class="download-more">
          <a class="btn" routerLink="/study-material">{{ 'dl.viewAll' | t }} ({{ total }}) →</a>
        </div>
      </div>
    </section>
  `,
})
export class Downloads {
  protected readonly items = DOWNLOADS.slice(0, 3);
  protected readonly total = DOWNLOADS.length;
}
