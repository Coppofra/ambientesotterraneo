import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // { changed code }

@Component({
  selector: 'esercizio2',
  standalone: true,
  imports: [CommonModule, FormsModule], // { changed code }
  template: `
    <div>
      <div class="mb-2">
        <input class="form-control form-control-sm" placeholder="Nuovo elemento" [(ngModel)]="newItem" name="newItem" /> <!-- { changed code } -->
        <div class="mt-2">
          <button class="btn btn-success btn-sm" (click)="add()">Aggiungi</button>
        </div>
      </div>

      <ul class="list-group">
        <li class="list-group-item" *ngFor="let item of items(); let i = index">
          {{ i + 1 }} - {{ item }}
        </li>
      </ul>
    </div>
  `
})
export class Esercizio2 {
  items = signal<string[]>(['mele', 'banane', 'arance']);
  newItem = '';

  add() {
    const v = this.newItem.trim();
    if (v) {
      this.items.update(arr => [...arr, v]);
      this.newItem = '';
    }
  }
}
