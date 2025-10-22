import { Component } from '@angular/core';
import { Componente1 } from './componente1/componente1';
import { Esercizio1 } from './esercizio1/esercizio1';
import { Esercizio2 } from './esercizio2/esercizio2';
import { Esercizio3 } from './esercizio3/esercizio3';
import { Post } from './post/post';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Componente1, Esercizio1, Esercizio2, Esercizio3, Post],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  x = "ciao"
  posts = [
{
titolo: 'titolo1',
testo: 'esempio di testo1'
},
{
titolo: 'titolo1',
testo: 'esempio di testo2'
},
{
titolo: 'titolo3',
testo: 'esempio di testo3'
}
];

// restituisce solo i post con testo di lunghezza <= 20
get visiblePosts() {
	return this.posts.filter(p => (p.testo ?? '').length <= 20);
}
}
