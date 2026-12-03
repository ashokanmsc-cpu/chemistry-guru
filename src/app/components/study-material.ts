import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../core/translate.pipe';
import { DOWNLOADS } from '../data/downloads';
import { DownloadCard } from './download-card';

@Component({
  selector: 'app-study-material',
  imports: [TranslatePipe, RouterLink, DownloadCard],
  host: { style: 'display:contents' },
  template: `
    <section class="section downloads cfs-page">
      <div class="wrap">
        <a class="cfs-back" routerLink="/" fragment="downloads">{{ 'dl.back' | t }}</a>
        <div class="section-head">
          <div>
            <div class="kicker">{{ 'dl.kicker' | t }}</div>
            <h2>{{ 'dl.allTitle' | t }}</h2>
            <p>{{ 'dl.text' | t }}</p>
          </div>
        </div>
        @for (group of groups; track group.std) {
          <h3 class="download-group">{{ group.heading | t }}</h3>
          <div class="download-grid">
            @for (item of group.items; track item.file) {
              <article [appDownloadCard]="item"></article>
            }
          </div>
        }
      </div>
    </section>
  `,
})
export class StudyMaterial {
  protected readonly groups = ([12, 11] as const).map(std => ({
    std,
    heading: `dl.class${std}` as const,
    items: DOWNLOADS.filter(item => item.std === std),
  }));
}
