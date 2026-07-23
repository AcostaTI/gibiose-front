import { EditoraModel } from './editora.model';

export interface QuadrinhoModel {
  titulo: string;
  editora: EditoraModel;
  favorito: boolean;
  imagem: string;
}