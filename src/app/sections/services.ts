import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  template: `
    <section id="servicios" class="section">
      <div class="container">
        <div class="section-head">
          <h2 class="title">Dos servicios, un mismo objetivo: que tu negocio avance</h2>
          <p>Puedes empezar por uno solo o combinarlos. Te ayudamos a decidir qué te conviene.</p>
        </div>

        <div class="services">
          <article class="service">
            <div class="service-copy">
              <h3 class="subtitle">Páginas web</h3>
              <p class="intro">
                Un sitio completo para que te encuentren, te conozcan y te escriban.
              </p>
              <ul class="checks">
                <li>Se ve bien en celular y en computador</li>
                <li>Tus productos o servicios explicados con claridad</li>
                <li>Botón de WhatsApp y formulario de contacto</li>
                <li>Preparada para aparecer en buscadores como Google</li>
              </ul>
            </div>
            <div class="browser" aria-hidden="true">
              <div class="browser-bar"><i></i><i></i><i></i></div>
              <div class="browser-body">
                <b class="line w70"></b>
                <b class="line w45"></b>
                <b class="pill"></b>
                <div class="tiles"><b></b><b></b><b></b></div>
              </div>
            </div>
          </article>

          <article class="service">
            <div class="service-copy">
              <h3 class="subtitle">Automatizaciones</h3>
              <p class="intro">
                Lo que haces a mano una y otra vez, funcionando solo. Menos tareas repetitivas y más
                tiempo para vender.
              </p>
              <ul class="checks">
                <li>Respuestas a las preguntas de siempre</li>
                <li>Recordatorios de citas y pagos</li>
                <li>Pedidos y datos ordenados en una hoja de cálculo</li>
                <li>Seguimiento a clientes interesados</li>
              </ul>
            </div>
            <div class="flow">
              <p class="flow-label">Por ejemplo</p>
              <ol>
                <li>Un cliente escribe pidiendo información</li>
                <li>Sus datos quedan guardados</li>
                <li>Recibe respuesta al momento</li>
                <li>Tú solo atiendes lo que necesita de ti</li>
              </ol>
            </div>
          </article>
        </div>

        <h3 class="subtitle fit-title">Pensado para negocios como el tuyo</h3>
        <ul class="fit">
          <li>
            <strong>Restaurantes</strong>
            <span>Menú en línea, pedidos y reservas más ordenados.</span>
          </li>
          <li>
            <strong>Tiendas</strong>
            <span>Catálogo visible y consultas de clientes bien atendidas.</span>
          </li>
          <li>
            <strong>Profesionales independientes</strong>
            <span>Presencia seria en internet y una agenda que se organiza sola.</span>
          </li>
        </ul>
      </div>
    </section>
  `,
  styles: `
    .services {
      display: grid;
      gap: 1.25rem;
    }
    .service {
      display: grid;
      gap: 2.5rem;
      padding: clamp(1.5rem, 4vw, 3.5rem);
      background: var(--surface);
      border-radius: var(--radius);
    }
    .subtitle {
      font-size: 1.375rem;
    }
    .intro {
      margin-top: 0.75rem;
      color: var(--text-2);
    }
    .checks {
      display: grid;
      gap: 0.625rem;
      margin-top: 1.5rem;
    }
    .checks li {
      position: relative;
      padding-left: 1.5rem;
    }
    .checks li::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.42em;
      width: 0.8em;
      height: 0.42em;
      border-left: 2px solid var(--accent);
      border-bottom: 2px solid var(--accent);
      transform: rotate(-45deg);
    }
    .browser {
      align-self: center;
      border: 1px solid var(--line);
      border-radius: 8px;
      overflow: hidden;
      background: var(--bg);
    }
    .browser-bar {
      display: flex;
      gap: 0.375rem;
      padding: 0.75rem 0.875rem;
      border-bottom: 1px solid var(--line);
    }
    .browser-bar i {
      width: 0.5rem;
      height: 0.5rem;
      border-radius: 50%;
      background: rgb(255 255 255 / 0.2);
    }
    .browser-body {
      display: grid;
      gap: 0.75rem;
      padding: clamp(1.25rem, 3vw, 2rem);
    }
    .line {
      display: block;
      height: 0.625rem;
      border-radius: 3px;
      background: rgb(255 255 255 / 0.75);
    }
    .w70 {
      width: 70%;
    }
    .w45 {
      width: 45%;
      background: rgb(255 255 255 / 0.28);
    }
    .pill {
      display: block;
      width: 6rem;
      height: 1.5rem;
      margin-top: 0.25rem;
      border-radius: 5px;
      background: var(--primary);
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.625rem;
      margin-top: 0.75rem;
    }
    .tiles b {
      display: block;
      aspect-ratio: 4 / 3;
      border-radius: 5px;
      background: var(--surface);
    }
    .flow {
      align-self: center;
    }
    .flow-label {
      margin-bottom: 1rem;
      color: var(--accent);
      font-size: 0.9375rem;
      font-weight: 500;
    }
    .flow ol {
      display: grid;
      gap: 1.5rem;
    }
    .flow li {
      position: relative;
      padding: 0.875rem 1rem;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--bg);
      font-size: 1rem;
    }
    .flow li:not(:last-child)::after {
      content: '';
      position: absolute;
      left: 1.25rem;
      top: 100%;
      width: 1px;
      height: 1.5rem;
      background: var(--accent);
    }
    .fit-title {
      margin-top: clamp(3.5rem, 8vw, 5.5rem);
    }
    .fit {
      display: grid;
      margin-top: 1rem;
    }
    .fit li {
      display: grid;
      gap: 0.25rem;
      padding-block: 1.25rem;
      border-top: 1px solid var(--line);
    }
    .fit strong {
      font-weight: 600;
    }
    .fit span {
      color: var(--text-2);
    }
    @media (min-width: 56rem) {
      .service {
        grid-template-columns: 1.1fr 1fr;
        gap: 4rem;
      }
      .fit {
        grid-template-columns: repeat(3, 1fr);
        column-gap: 2rem;
      }
    }
  `,
})
export class Services {}
