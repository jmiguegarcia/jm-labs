import { Component } from '@angular/core';
import { whatsappHref } from '../site.config';

@Component({
  selector: 'app-hero',
  template: `
    <section id="inicio" class="hero">
      <div id="contenido" class="container grid">
        <div class="copy">
          <p class="eyebrow">Páginas web y automatizaciones para negocios</p>
          <h1>Tu negocio en internet. <span>Tus tareas en automático.</span></h1>
          <p class="lead">
            Creamos tu página web completa y automatizamos lo que se repite todos los días, para que
            ahorres tiempo y vendas más.
          </p>
          <div class="actions">
            <a class="btn" [href]="whatsapp">
              <img src="icons/whatsapp.svg" alt="" width="20" height="20" />
              Escríbenos por WhatsApp
            </a>
            <a class="btn btn-ghost" href="#servicios">Ver servicios</a>
          </div>
        </div>
        <img class="mark" src="brand/logo-anillo.svg" alt="" width="420" height="420" />
      </div>
      <div class="rule"></div>
    </section>
  `,
  styles: `
    .hero {
      position: relative;
    }
    .grid {
      display: grid;
      gap: 3.5rem;
      padding-block: clamp(3.5rem, 10vw, 7.5rem);
    }
    .eyebrow {
      color: var(--accent);
      font-size: 0.9375rem;
      font-weight: 500;
    }
    h1 {
      margin-top: 1.25rem;
      font-family: var(--font-display);
      font-size: clamp(1.6rem, 0.85rem + 3.5vw, 3.25rem);
      font-weight: 700;
      line-height: 1.25;
      letter-spacing: 0.01em;
    }
    h1 span {
      display: block;
      margin-top: 0.15em;
      font-weight: 400;
    }
    .lead {
      max-width: 34rem;
      margin-top: 1.75rem;
      color: var(--text-2);
      font-size: clamp(1.125rem, 1rem + 0.4vw, 1.3125rem);
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.875rem;
      margin-top: 2.5rem;
    }
    .mark {
      width: min(62%, 15rem);
      height: auto;
      justify-self: start;
    }
    .rule {
      height: 2px;
      background: var(--gradient);
    }
    @media (max-width: 29.99rem) {
      .btn {
        width: 100%;
      }
    }
    @media (min-width: 60rem) {
      .grid {
        grid-template-columns: minmax(0, 1fr) minmax(0, 24rem);
        align-items: center;
        gap: 4rem;
      }
      .mark {
        width: 100%;
        justify-self: end;
      }
    }
  `,
})
export class Hero {
  protected readonly whatsapp = whatsappHref();
}
