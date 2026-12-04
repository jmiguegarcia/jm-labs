import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { hasWhatsappNumber, SITE, whatsappHref } from '../site.config';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  template: `
    <section id="contacto" class="section band">
      <div class="container layout">
        <div>
          <h2 class="title">Cuéntanos qué necesita tu negocio</h2>
          <p class="intro">Escríbenos sin compromiso. Te respondemos con palabras simples.</p>
          <ul class="channels">
            <li>
              <a class="btn" [href]="whatsapp">
                <img src="icons/whatsapp.svg" alt="" width="20" height="20" />
                WhatsApp
              </a>
              @if (!hasNumber) {
                <span class="ph">{{ site.whatsappNumber }}</span>
              }
            </li>
            <li>
              <a class="btn btn-ghost" [href]="site.instagramUrl" target="_blank" rel="noopener">
                <img src="icons/instagram.svg" alt="" width="20" height="20" />
                &#64;{{ site.instagramHandle }} en Instagram
              </a>
            </li>
          </ul>
        </div>

        <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
          <div class="field">
            <label for="nombre">Tu nombre</label>
            <input
              id="nombre"
              type="text"
              autocomplete="name"
              formControlName="nombre"
              [attr.aria-invalid]="showError('nombre')"
              [attr.aria-describedby]="showError('nombre') ? 'nombre-error' : null"
            />
            @if (showError('nombre')) {
              <p class="error" id="nombre-error">Escribe tu nombre.</p>
            }
          </div>
          <div class="field">
            <label for="negocio">Tu negocio <span class="optional">(opcional)</span></label>
            <input
              id="negocio"
              type="text"
              autocomplete="organization"
              formControlName="negocio"
            />
          </div>
          <div class="field">
            <label for="mensaje">¿En qué te podemos ayudar?</label>
            <textarea
              id="mensaje"
              rows="5"
              formControlName="mensaje"
              [attr.aria-invalid]="showError('mensaje')"
              [attr.aria-describedby]="showError('mensaje') ? 'mensaje-error' : null"
            ></textarea>
            @if (showError('mensaje')) {
              <p class="error" id="mensaje-error">Cuéntanos brevemente qué necesitas.</p>
            }
          </div>
          <button class="btn" type="submit">Enviar por WhatsApp</button>
          <p class="hint">Se abre WhatsApp con tu mensaje listo. Tú decides si lo envías.</p>
          <p class="status" role="status">{{ status() }}</p>
        </form>
      </div>
    </section>
  `,
  styles: `
    .band {
      background: var(--surface);
    }
    .layout {
      display: grid;
      gap: 3.5rem;
    }
    .intro {
      margin-top: 1.25rem;
      color: var(--text-2);
      font-size: 1.125rem;
    }
    .channels {
      display: grid;
      gap: 0.875rem;
      margin-top: 2.25rem;
    }
    .channels li {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.75rem;
    }
    .field {
      margin-bottom: 1.25rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
    }
    .optional {
      color: var(--text-2);
      font-weight: 400;
    }
    input,
    textarea {
      display: block;
      width: 100%;
      min-height: 3rem;
      padding: 0.75rem 0.875rem;
      border: 1px solid rgb(255 255 255 / 0.28);
      border-radius: 8px;
      background: var(--bg);
      color: #fff;
      font: inherit;
    }
    textarea {
      resize: vertical;
    }
    [aria-invalid='true'] {
      border-color: var(--spot);
    }
    .error {
      margin-top: 0.375rem;
      color: var(--spot);
      font-size: 0.9375rem;
    }
    .hint {
      margin-top: 0.875rem;
      color: var(--text-2);
      font-size: 0.9375rem;
    }
    .status:empty {
      display: none;
    }
    .status {
      margin-top: 0.875rem;
      color: var(--accent);
      font-size: 0.9375rem;
    }
    @media (max-width: 29.99rem) {
      form .btn {
        width: 100%;
      }
    }
    @media (min-width: 60rem) {
      .layout {
        grid-template-columns: 1fr 1fr;
        gap: 5rem;
      }
    }
  `,
})
export class Contact {
  protected readonly site = SITE;
  protected readonly whatsapp = whatsappHref();
  protected readonly hasNumber = hasWhatsappNumber();
  protected readonly status = signal('');

  protected readonly form = inject(NonNullableFormBuilder).group({
    nombre: ['', [Validators.required, Validators.pattern(/\S/)]],
    negocio: [''],
    mensaje: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  protected showError(field: 'nombre' | 'mensaje'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.status.set('');
      return;
    }
    if (!this.hasNumber) {
      this.status.set('Todavía no hemos configurado el número de WhatsApp de este formulario.');
      return;
    }
    const { nombre, negocio, mensaje } = this.form.getRawValue();
    const lines = [`Hola, soy ${nombre.trim()}.`];
    if (negocio.trim()) {
      lines.push(`Mi negocio: ${negocio.trim()}.`);
    }
    lines.push(mensaje.trim());
    window.open(whatsappHref(lines.join('\n')), '_blank', 'noopener');
    this.status.set('Abrimos WhatsApp en otra pestaña con tu mensaje listo.');
  }
}
