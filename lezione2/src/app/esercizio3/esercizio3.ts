import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Studente { nome: string; voto: number; }

@Component({
  selector: 'esercizio3',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
      <form class="row g-2 align-items-end mb-3" (ngSubmit)="add()">
        <div class="col-auto">
          <label class="form-label small">Nome</label>
          <input class="form-control form-control-sm" [(ngModel)]="nome" name="nome" required />
        </div>
        <div class="col-auto">
          <label class="form-label small">Voto</label>
          <input type="number" class="form-control form-control-sm" [(ngModel)]="voto" name="voto" min="0" max="30" required />
        </div>
        <div class="col-auto">
          <button class="btn btn-primary btn-sm" type="button" (click)="add()">Aggiungi</button>
        </div>
      </form>

      <table class="table table-striped table-sm">
        <thead>
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Voto</th>
            <th>Azioni</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let s of studenti(); let i = index">
            <td>{{ i + 1 }}</td>
            <td>{{ s.nome }}</td>
            <td>{{ s.voto }}</td>
            <td>
              <button class="btn btn-danger btn-sm" (click)="remove(i)">Elimina</button>
            </td>
          </tr>
          <tr *ngIf="studenti().length === 0">
            <td colspan="4" class="text-center">Nessuno studente presente</td>
          </tr>
        </tbody>
      </table>
    </div>
  `
})
export class Esercizio3 {
  studenti = signal<Studente[]>([
    { nome: 'Mario Rossi', voto: 28 },
    { nome: 'Luisa Bianchi', voto: 30 }
  ]);

  nome = '';
  voto: number | null = null;

  add() {
    const n = this.nome.trim();
    const v = Number(this.voto);
    if (!n || isNaN(v)) return;
    this.studenti.update(s => [...s, { nome: n, voto: v }]);
    this.nome = '';
    this.voto = null;
  }

  remove(index: number) {
    this.studenti.update(s => s.filter((_, i) => i !== index));
  }
}
