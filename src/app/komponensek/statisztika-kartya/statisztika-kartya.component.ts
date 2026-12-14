import { Component, input } from '@angular/core';

@Component({
  selector: 'app-statisztika-kartya',
  standalone: true,
  template: `
    <section class="statisztika-kartya">
      <span>{{ cim() }}</span>
      <strong>{{ ertek() }}</strong>
    </section>
  `,
  styles: [`
    .statisztika-kartya {
      min-height: 112px;
      padding: 20px 22px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
      background: #fff;
      border: 1px solid #e8ebf2;
      border-radius: 12px;
    }
    span { color: #70798b; font-size: 13px; }
    strong { color: #202b3c; font-size: 29px; font-weight: 700; }
  `]
})
export class StatisztikaKartyaComponent {
  cim = input.required<string>();
  ertek = input.required<number>();
}
