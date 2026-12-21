import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { categories, Category, filterProjects } from './projects';

@Component({
  imports: [RouterLink],
  template: `
  <section class="hero" aria-labelledby="gallery-title">
    <p class="label"><span class="dot" aria-hidden="true"></span> Architecture portfolio demo</p>
    <h1 id="gallery-title">Ideas in<br><em>section.</em></h1>
    <p class="hero-note">A small, editable gallery for architecture work. Browse three fictional studies, then build a portfolio of your own.</p>
  </section>
  <section class="catalog" aria-labelledby="catalog-title">
    <div class="catalog-top"><div><p class="label">01 / The collection</p><h2 id="catalog-title">Project studies</h2></div>
      <label class="search"><span>Search projects</span><input type="search" [value]="query()" (input)="update($event)" placeholder="Try library or landscape"></label>
    </div>
    <div class="filter-row"><div class="filters" aria-label="Project categories" role="group">
      @for (option of categories; track option) { <button type="button" [attr.aria-pressed]="category() === option" (click)="category.set(option)">{{option}}</button> }
    </div><p class="count" role="status">{{results().length}} {{results().length === 1 ? 'project' : 'projects'}}</p></div>
    <div class="grid">
      @for (project of results(); track project.id) {
        <article class="card"><a [routerLink]="['/project', project.id]" class="card-link">
          <img [src]="project.image" [alt]="project.alt" width="800" height="560">
          <div class="card-copy"><p class="label">{{project.category}}</p><h3>{{project.name}}</h3><p class="subtitle">{{project.subtitle}}</p><span class="card-arrow" aria-hidden="true">↗</span></div>
        </a></article>
      } @empty { <p class="empty">No projects match. Try a different category or search term.</p> }
    </div>
  </section>
  `
})
export class Gallery {
  readonly categories = categories;
  readonly category = signal<Category>('All');
  readonly query = signal('');
  readonly results = computed(() => filterProjects(this.category(), this.query()));
  update(event: Event) { this.query.set((event.target as HTMLInputElement).value); }
}
