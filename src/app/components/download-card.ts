import { Component, inject, input } from '@angular/core';
import { LanguageService } from '../core/language.service';
import { TranslatePipe } from '../core/translate.pipe';
import { Download } from '../data/downloads';

@Component({
  selector: 'article[appDownloadCard]',
  imports: [TranslatePipe],
  host: { class: 'download-card' },
  template: `
    <div class="download-top">
      <span class="pdf-badge" aria-hidden="true">PDF</span>
      <span class="chip">{{ language.pick(item().medium) }}</span>
    </div>
    <h3>{{ language.pick(item().title) }}</h3>
    <p>{{ language.pick(item().description) }}</p>
    <div class="download-meta">{{ item().pages }} {{ 'dl.pages' | t }}@if (item().size) { · {{ item().size }} }</div>
    <div class="download-actions">
      <a class="btn" [href]="'downloads/' + item().file" [attr.download]="item().file">{{ 'dl.download' | t }}</a>
      <a class="btn ghost" [href]="'downloads/' + item().file" target="_blank" rel="noopener">{{ 'dl.view' | t }}</a>
    </div>
  `,
})
export class DownloadCard {
  readonly item = input.required<Download>({ alias: 'appDownloadCard' });
  protected readonly language = inject(LanguageService);
}
