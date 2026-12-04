import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  template: `
    <section id="proyectos" class="section">
      <div class="container">
        <div class="section-head">
          <h2 class="title">Proyectos</h2>
          <p>Algunos de los negocios con los que hemos trabajado.</p>
        </div>
        <ul class="projects">
          @for (n of [1, 2, 3]; track n) {
            <li>
              <div class="thumb">
                <span class="ph">[IMAGEN DEL PROYECTO {{ n }}]</span>
              </div>
              <h3 class="subtitle">
                <span class="ph">[PROYECTO {{ n }}]</span>
              </h3>
              <p class="kind"><span class="ph">[TIPO DE NEGOCIO]</span></p>
              <p class="desc"><span class="ph">[QUÉ HICIMOS Y QUÉ LOGRÓ]</span></p>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .projects {
      display: grid;
      gap: 2.5rem 1.5rem;
    }
    .thumb {
      display: grid;
      place-items: center;
      aspect-ratio: 16 / 10;
      margin-bottom: 1.25rem;
      padding: 1rem;
      border-radius: var(--radius);
      background: var(--surface);
      text-align: center;
    }
    .kind,
    .desc {
      margin-top: 0.75rem;
    }
    @media (min-width: 48rem) {
      .projects {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  `,
})
export class Projects {}
