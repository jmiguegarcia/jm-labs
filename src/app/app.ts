import { Component } from '@angular/core';
import { Contact } from './sections/contact';
import { Faq } from './sections/faq';
import { Footer } from './sections/footer';
import { Header } from './sections/header';
import { Hero } from './sections/hero';
import { Plans } from './sections/plans';
import { Process } from './sections/process';
import { Projects } from './sections/projects';
import { Services } from './sections/services';
import { WhatsappFab } from './sections/whatsapp-fab';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Services, Process, Projects, Plans, Faq, Contact, Footer, WhatsappFab],
  template: `
    <app-header />
    <main>
      <app-hero />
      <app-services />
      <app-process />
      <app-projects />
      <app-plans />
      <app-faq />
      <app-contact />
    </main>
    <app-footer />
    <app-whatsapp-fab />
  `,
})
export class App {}
