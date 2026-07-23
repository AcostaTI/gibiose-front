import { Component, signal } from '@angular/core';
import { Cabecalho } from './component/cabecalho/cabecalho';
import { Rodape } from './component/rodape/rodape';
import { ListaQuadrinhos} from './component/lista-quadrinhos/lista-quadrinhos';


@Component({
  selector: 'app-root',
  imports: [
    Cabecalho, 
    Rodape, 
    ListaQuadrinhos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gibiose');
}
