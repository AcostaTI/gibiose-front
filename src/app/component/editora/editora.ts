import { Component, input } from '@angular/core';
import { Quadrinho } from '../quadrinho/quadrinho';
import { EditoraModel } from '../quadrinho/editora.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-editora',
  imports: [
    Quadrinho,
    CommonModule,
  ],
  templateUrl: './editora.html',
  styleUrl: './editora.css',
})
export class Editora {

  editora = input.required<EditoraModel>();
}
