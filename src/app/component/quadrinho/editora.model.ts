import { QuadrinhoModel } from './quadinho.model';

export interface EditoraModel {
  id: string;
  value: string;
  quadrinhos: QuadrinhoModel[];
}
