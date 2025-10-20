import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'esercizio1',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <button class="btn btn-primary btn-sm mb-2" (click)="toggle()">
        {{ visibility() ? 'Nascondi' : 'Mostra' }}
      </button>
      <div *ngIf="visibility()" class="p-2 border rounded">
        Questo contenuto è visibile grazie a *ngIf.
      </div>
    </div>
  `
})
export class Esercizio1 {
  visibility = signal(true);
  toggle() {
    this.visibility.set(!this.visibility());
  }
}
