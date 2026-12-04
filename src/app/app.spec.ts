import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { hasWhatsappNumber, whatsappHref } from './site.config';

describe('App', () => {
  it('muestra la propuesta de valor y todas las secciones', async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('h1').length).toBe(1);
    expect(el.querySelector('h1')?.textContent).toContain('Tu negocio en internet');
    for (const id of ['servicios', 'como-trabajamos', 'proyectos', 'planes', 'preguntas', 'contacto']) {
      expect(el.querySelector(`#${id}`), id).not.toBeNull();
    }
  });
});

describe('whatsappHref', () => {
  it('lleva a #contacto mientras el número es un marcador', () => {
    expect(hasWhatsappNumber('[NÚMERO DE WHATSAPP]')).toBe(false);
    expect(whatsappHref('Hola', '[NÚMERO DE WHATSAPP]')).toBe('#contacto');
  });

  it('arma el enlace de wa.me con el mensaje codificado', () => {
    expect(whatsappHref('Hola, ¿cómo?', '573001234567')).toBe(
      'https://wa.me/573001234567?text=Hola%2C%20%C2%BFc%C3%B3mo%3F',
    );
  });
});
