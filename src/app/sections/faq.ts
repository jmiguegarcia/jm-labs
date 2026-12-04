import { Component } from '@angular/core';

@Component({
  selector: 'app-faq',
  template: `
    <section id="preguntas" class="section">
      <div class="container layout">
        <h2 class="title">Preguntas frecuentes</h2>
        <div class="list">
          <details>
            <summary>¿Cuánto cuesta?</summary>
            <p>
              Los valores de referencia están en <a href="#planes">Planes</a>. El valor final depende
              de lo que necesite tu negocio y te lo confirmamos antes de empezar.
            </p>
          </details>
          <details>
            <summary>¿Cuánto se demora?</summary>
            <p><span class="ph">[TIEMPO DE ENTREGA]</span></p>
          </details>
          <details>
            <summary>¿Necesito saber de tecnología?</summary>
            <p>
              No. Nosotros nos encargamos de la parte técnica y te explicamos lo necesario con
              palabras simples.
            </p>
          </details>
          <details>
            <summary>¿Qué tareas se pueden automatizar?</summary>
            <p>
              Sobre todo las que se repiten siempre igual, como responder preguntas frecuentes,
              enviar recordatorios u organizar datos. Cuéntanos cuál te quita más tiempo y te decimos
              si se puede.
            </p>
          </details>
          <details>
            <summary>¿Puedo pedir cambios después de publicar?</summary>
            <p><span class="ph">[CONDICIONES DE SOPORTE Y CAMBIOS]</span></p>
          </details>
          <details>
            <summary>¿Cómo se paga?</summary>
            <p><span class="ph">[FORMAS DE PAGO]</span></p>
          </details>
        </div>
      </div>
    </section>
  `,
  styles: `
    .layout {
      display: grid;
      gap: 2.5rem;
    }
    details {
      border-top: 1px solid var(--line);
    }
    details:last-child {
      border-bottom: 1px solid var(--line);
    }
    summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding-block: 1.25rem;
      font-weight: 600;
      cursor: pointer;
      list-style: none;
    }
    summary::-webkit-details-marker {
      display: none;
    }
    summary::after {
      content: '+';
      flex: none;
      color: var(--accent);
      font-size: 1.5rem;
      font-weight: 400;
      line-height: 1;
    }
    details[open] summary::after {
      content: '\\2212';
    }
    details p {
      max-width: 40rem;
      padding-bottom: 1.5rem;
      color: var(--text-2);
    }
    details a {
      color: var(--accent);
    }
    @media (min-width: 60rem) {
      .layout {
        grid-template-columns: 1fr 1.6fr;
        gap: 4rem;
      }
    }
  `,
})
export class Faq {}
