import { Component } from '@angular/core';
import { whatsappHref } from '../site.config';

@Component({
  selector: 'app-plans',
  template: `
    <section id="planes" class="section band">
      <div class="container">
        <div class="section-head">
          <h2 class="title">Planes</h2>
          <p>Elige por dónde empezar. Antes de arrancar te confirmamos el valor exacto.</p>
        </div>
        <ul class="plans">
          @for (plan of plans; track plan.name) {
            <li>
              <h3 class="subtitle">{{ plan.name }}</h3>
              <p class="for">{{ plan.forWhom }}</p>
              <p class="price"><span class="ph">[PRECIO]</span></p>
              <p class="includes"><span class="ph">[QUÉ INCLUYE]</span></p>
              <a class="btn btn-ghost" [href]="plan.href">Quiero este plan</a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .band {
      background: var(--surface);
    }
    .plans {
      display: grid;
      gap: 1.25rem;
    }
    li {
      display: flex;
      flex-direction: column;
      padding: clamp(1.5rem, 3vw, 2.25rem);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      background: var(--bg);
    }
    .for {
      margin-top: 0.5rem;
      color: var(--text-2);
    }
    .price {
      margin-top: 1.5rem;
      font-size: 1.5rem;
    }
    .includes {
      flex: 1;
      margin-block: 1.25rem 2rem;
    }
    @media (min-width: 56rem) {
      .plans {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  `,
})
export class Plans {
  protected readonly plans = [
    {
      name: 'Página web',
      forWhom: 'Para tener tu negocio en internet.',
      href: whatsappHref('Hola, me interesa el plan Página web de JM Labs.'),
    },
    {
      name: 'Automatización',
      forWhom: 'Para quitarte de encima tareas repetitivas.',
      href: whatsappHref('Hola, me interesa el plan Automatización de JM Labs.'),
    },
    {
      name: 'Web + automatización',
      forWhom: 'Para tener las dos cosas funcionando juntas.',
      href: whatsappHref('Hola, me interesa el plan Web + automatización de JM Labs.'),
    },
  ];
}
