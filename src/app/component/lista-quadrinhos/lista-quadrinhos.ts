import { Component, OnInit } from '@angular/core';
import { QuadrinhoModel } from '../quadrinho/quadinho.model';
import { MOCK_QUADRINHOS } from '../../mock-quadrinhos';
import { EditoraModel } from '../quadrinho/editora.model';
import { Editora } from '../editora/editora';

@Component({
  selector: 'app-lista-quadrinhos',
  imports: [Editora],
  templateUrl: './lista-quadrinhos.html',
  styleUrl: './lista-quadrinhos.css',
})
export class ListaQuadrinhos implements OnInit {
  editoras: EditoraModel[] = [];
  quadrinhosPorEditora: Map<string, QuadrinhoModel[]> = new Map();

  ngOnInit() {
    this.quadrinhosPorEditora = new Map();

    MOCK_QUADRINHOS.forEach((quadrinho) => {
      const editoraId = quadrinho.editora.id;
      if (!this.quadrinhosPorEditora.has(editoraId)) {
        this.quadrinhosPorEditora.set(editoraId, []);
      }
      this.quadrinhosPorEditora.get(editoraId)?.push(quadrinho);
    });

    this.editoras = [
      {
        id: 'dc',
        value: 'DC Comics',
        quadrinhos: this.quadrinhosPorEditora.get('dc') ?? [],  
      },
      {
        id: 'marvel',
        value: 'Marvel Comics',
        quadrinhos: this.quadrinhosPorEditora.get('marvel') ?? [],
      },
      {
        id: 'vertigo',
        value: 'Vertigo',
        quadrinhos: this.quadrinhosPorEditora.get('vertigo') ?? [],
      },
      {
        id: 'dark-horse',
        value: 'Dark Horse Comics',
        quadrinhos: this.quadrinhosPorEditora.get('dark-horse') ?? [],
      },
      {
        id: 'image',
        value: 'Image Comics',
        quadrinhos: this.quadrinhosPorEditora.get('image') ?? [],
      },
      {
        id: 'mauricio-sousa',
        value: 'Mauricio de Sousa Produções',
        quadrinhos: this.quadrinhosPorEditora.get('mauricio-sousa') ?? [],
      },
      {
        id: 'companhia-das-letras',
        value: 'Companhia das Letras',
        quadrinhos: this.quadrinhosPorEditora.get('companhia-das-letras') ?? [],
      },
      {
        id: 'jbc',
        value: 'Editora JBC',
        quadrinhos: this.quadrinhosPorEditora.get('jbc') ?? [],
      }
    ];

    console.log(this.editoras);
  }
}
