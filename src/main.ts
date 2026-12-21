import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterLink, RouterOutlet, withHashLocation } from '@angular/router';
import { Gallery } from './app/gallery';
import { ProjectPage } from './app/project-page';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterOutlet],
  template: `
    <a class="skip" href="#main-content" (click)="skip($event)">Skip to content</a>
    <header class="site-header"><div class="shell head-row">
      <a routerLink="/" class="brand" aria-label="AUIVA Gallery home"><span class="brand-mark" aria-hidden="true"></span><span>AUIVA<span class="brand-sub">Gallery</span></span></a>
      <span class="edition">Teaching edition <span aria-hidden="true">/</span> 01</span>
    </div></header>
    <main id="main-content" class="shell" tabindex="-1"><router-outlet /></main>
    <footer class="shell footer"><span>AUIVA Gallery Starter</span><span>Fictional projects · Original sample illustrations</span></footer>
  `
})
class App {
  skip(event: MouseEvent) {
    event.preventDefault();
    document.getElementById('main-content')?.focus();
  }
}

bootstrapApplication(App, { providers: [provideRouter([
  { path: '', component: Gallery, title: 'Gallery | AUIVA Gallery Starter' },
  { path: 'project/:id', component: ProjectPage, title: 'Project | AUIVA Gallery Starter' },
  { path: '**', redirectTo: '' },
], withHashLocation())] }).catch(console.error);
