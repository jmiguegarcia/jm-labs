import { Component } from '@angular/core';

@Component({
  selector: 'app-process',
  template: `
    <section id="como-trabajamos" class="section tone-light">
      <div class="container">
        <div class="section-head">
          <h2 class="title">Cómo trabajamos</h2>
          <p>Cuatro pasos claros, sin tecnicismos y sin sorpresas.</p>
        </div>
        <ol class="steps">
          @for (step of steps; track step.title; let i = $index) {
            <li>
              <span class="num" aria-hidden="true">{{ i + 1 }}</span>
              <h3 class="subtitle">{{ step.title }}</h3>
              <p>{{ step.text }}</p>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
  styles: `
    .tone-light {
      background: var(--light);
      color: var(--ink);
    }
    .section-head p,
    li p {
      color: var(--ink-2);
    }
    .steps {
      display: grid;
      gap: 2.5rem;
    }
    li {
      position: relative;
      padding-left: 3.75rem;
    }
    .num {
      position: absolute;
      left: 0;
      top: 0;
      display: grid;
      place-items: center;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 50%;
      background: var(--primary);
      color: #fff;
      font-family: var(--font-display);
      font-size: 0.875rem;
      font-weight: 700;
    }
    li:not(:last-child)::after {
      content: '';
      position: absolute;
      left: 1.25rem;
      top: 3rem;
      bottom: -2rem;
      width: 1px;
      background: rgb(5 5 11 / 0.18);
    }
    li p {
      margin-top: 0.5rem;
    }
    @media (min-width: 60rem) {
      .steps {
        grid-template-columns: repeat(4, 1fr);
        gap: 2rem;
      }
      li {
        padding: 3.75rem 0 0;
      }
      li:not(:last-child)::after {
        left: 3.25rem;
        right: -1.25rem;
        top: 1.25rem;
        bottom: auto;
        width: auto;
        height: 1px;
      }
    }
  `,
})
export class Process {
  protected readonly steps = [
    {
      title: 'Conversamos',
      text: 'Nos cuentas cómo funciona tu negocio y qué te gustaría mejorar o qué te quita más tiempo.',
    },
    {
      title: 'Te proponemos',
      text: 'Te decimos qué haríamos, cuánto cuesta y cuánto tarda, antes de empezar.',
    },
    {
      title: 'Construimos',
      text: 'Diseñamos y desarrollamos tu proyecto. Te mostramos avances para que nos des tu opinión.',
    },
    {
      title: 'Lanzamos',
      text: 'Publicamos todo, comprobamos que funcione bien y te explicamos cómo usarlo.',
    },
  ];
}
