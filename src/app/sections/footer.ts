import { Component } from '@angular/core';
import { SITE } from '../site.config';

@Component({
  selector: 'app-footer',
  template: `
    <footer>
      <div class="container row">
        <img src="brand/logo-completo.svg" alt="JM Labs" width="133" height="24" />
        <p>Páginas web y automatizaciones para negocios en Colombia.</p>
        <a [href]="site.instagramUrl" target="_blank" rel="noopener">&#64;{{ site.instagramHandle }}</a>
      </div>
    </footer>
  `,
  styles: `
    footer {
      padding-block: 3rem 6.5rem;
      border-top: 1px solid var(--line);
      color: var(--text-2);
      font-size: 0.9375rem;
    }
    .row {
      display: grid;
      gap: 1rem;
    }
    img {
      height: 1.375rem;
      width: auto;
    }
    a:hover {
      color: #fff;
    }
    @media (min-width: 56rem) {
      footer {
        padding-bottom: 3rem;
      }
      .row {
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: 2rem;
      }
    }
  `,
})
export class Footer {
  protected readonly site = SITE;
}
