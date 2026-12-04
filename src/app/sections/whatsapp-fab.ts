import { Component } from '@angular/core';
import { whatsappHref } from '../site.config';

@Component({
  selector: 'app-whatsapp-fab',
  template: `
    <a class="fab" [href]="whatsapp" aria-label="Escríbenos por WhatsApp">
      <img src="icons/whatsapp.svg" alt="" width="26" height="26" />
    </a>
  `,
  styles: `
    .fab {
      position: fixed;
      right: 1rem;
      bottom: 1rem;
      z-index: 10;
      display: grid;
      place-items: center;
      width: 3.5rem;
      height: 3.5rem;
      border-radius: 50%;
      background: var(--primary);
      box-shadow: 0 6px 20px rgb(0 0 0 / 0.45);
    }
    @media (min-width: 60rem) {
      .fab {
        display: none;
      }
    }
  `,
})
export class WhatsappFab {
  protected readonly whatsapp = whatsappHref();
}
