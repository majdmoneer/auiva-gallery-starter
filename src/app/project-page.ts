import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { findProject } from './projects';

@Component({
  imports: [RouterLink],
  template: `
    <section class="detail">
      <a class="back" routerLink="/">← Back to gallery</a>
      @if (project(); as item) {
        <header class="detail-heading"><p class="label"><span class="dot"></span> {{item.category}} / Fictional study</p><h1>{{item.name}}</h1><p class="arabic" lang="ar" dir="rtl">{{item.arabic}}</p></header>
        <div class="detail-grid"><figure><img [src]="item.image" [alt]="item.alt" width="800" height="560"><figcaption>Original illustration for this sample project.</figcaption></figure>
        <div class="brief"><h2>Design brief</h2><p>{{item.brief}}</p><h2>Studio exercise</h2><ol>@for (prompt of item.prompts; track prompt) { <li>{{prompt}}</li> }</ol></div></div>
      } @else { <h1>Project not found</h1><p>This sample project may have been renamed or removed.</p> }
    </section>
  `
})
export class ProjectPage {
  readonly project = toSignal(inject(ActivatedRoute).paramMap.pipe(map(params => findProject(params.get('id')))));
}
