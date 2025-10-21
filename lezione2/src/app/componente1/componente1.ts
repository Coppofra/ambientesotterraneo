import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-componente1',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './componente1.html',
  styleUrls: ['./componente1.css']
})
export class Componente1 {
 @Input() testo = '';
}
