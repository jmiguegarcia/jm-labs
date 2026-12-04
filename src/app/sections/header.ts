import { Component, signal } from '@angular/core';
import { whatsappHref } from '../site.config';

@Component({
  selector: 'app-header',
  template: `
    <a class="skip" href="#contenido">Saltar al contenido</a>
    <header class="bar">
      <div class="container row">
        <a href="#inicio" class="brand" (click)="open.set(false)">
          <img src="brand/logo-completo.svg" alt="JM Labs, ir al inicio" width="166" height="30" />
        </a>

        <button
          type="button"
          class="toggle"
          [attr.aria-expanded]="open()"
          aria-controls="menu-principal"
          (click)="open.set(!open())"
        >
          {{ open() ? 'Cerrar' : 'Menú' }}
        </button>

        <nav id="menu-principal" aria-label="Principal" [class.is-open]="open()">
          <ul>
            @for (link of links; track link.href) {
              <li>
                <a [href]="link.href" (click)="open.set(false)">{{ link.label }}</a>
              </li>
            }
          </ul>
          <a class="btn cta" [href]="whatsapp" (click)="open.set(false)">Escríbenos</a>
        </nav>
      </div>
    </header>
  `,
  styles: `
    .skip {
      position: absolute;
      left: 1rem;
      top: -4rem;
      z-index: 30;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      background: #fff;
      color: var(--ink);
    }
    .skip:focus {
      top: 0.75rem;
    }
    .bar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: rgb(5 5 11 / 0.92);
      border-bottom: 1px solid var(--line);
    }
    .row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: var(--header-h);
    }
    .brand img {
      height: 1.625rem;
      width: auto;
    }
    .toggle {
      min-height: 2.75rem;
      padding: 0 0.875rem;
      border: 1px solid rgb(255 255 255 / 0.28);
      border-radius: 8px;
      background: none;
      color: #fff;
      font: 500 0.9375rem var(--font-body);
      cursor: pointer;
    }
    nav {
      display: none;
      position: absolute;
      inset: 100% 0 auto;
      padding: 0.75rem var(--gutter) 1.5rem;
      background: var(--bg);
      border-bottom: 1px solid var(--line);
    }
    nav.is-open {
      display: block;
    }
    nav li a {
      display: block;
      padding: 0.75rem 0;
      text-decoration: none;
      font-weight: 500;
    }
    .cta {
      width: 100%;
      margin-top: 0.75rem;
    }
    @media (min-width: 60rem) {
      .toggle {
        display: none;
      }
      nav {
        display: flex;
        position: static;
        align-items: center;
        gap: 2rem;
        padding: 0;
        border: 0;
        background: none;
      }
      nav ul {
        display: flex;
        gap: 1.75rem;
      }
      nav li a {
        padding: 0.5rem 0;
        color: var(--text-2);
        font-size: 0.9375rem;
        transition: color 0.15s ease;
      }
      nav li a:hover {
        color: #fff;
      }
      .cta {
        width: auto;
        margin: 0;
        min-height: 2.75rem;
        padding-inline: 1.25rem;
        font-size: 0.9375rem;
      }
    }
  `,
})
export class Header {
  protected readonly open = signal(false);
  protected readonly whatsapp = whatsappHref();
  protected readonly links = [
    { href: '#servicios', label: 'Servicios' },
    { href: '#como-trabajamos', label: 'Cómo trabajamos' },
    { href: '#proyectos', label: 'Proyectos' },
    { href: '#planes', label: 'Planes' },
    { href: '#preguntas', label: 'Preguntas' },
    { href: '#contacto', label: 'Contacto' },
  ];
}
