import { Component, input } from '@angular/core';
import { QuadrinhoModel } from './quadinho.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-quadrinho',
  imports: [CommonModule],
  templateUrl: './quadrinho.html',
  styleUrl: './quadrinho.css',
})
export class Quadrinho {
  
  quadrinho = input.required<QuadrinhoModel>();

  alternarFavorito() {
    this.quadrinho().favorito = !this.quadrinho().favorito;
  }

}
