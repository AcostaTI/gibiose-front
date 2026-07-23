import { EditoraModel } from './component/quadrinho/editora.model';
import { QuadrinhoModel } from './component/quadrinho/quadinho.model';

export const EDITORA_DC: EditoraModel = { id: 'dc', value: 'DC Comics', quadrinhos: [] };
export const EDITORA_MARVEL: EditoraModel = { id: 'marvel', value: 'Marvel Comics', quadrinhos: [] };
export const EDITORA_VERTIGO: EditoraModel = { id: 'vertigo', value: 'Vertigo', quadrinhos: [] };
export const EDITORA_DARK_HORSE: EditoraModel = { id: 'dark-horse', value: 'Dark Horse Comics', quadrinhos: [] };
export const EDITORA_IMAGE: EditoraModel = { id: 'image', value: 'Image Comics', quadrinhos: [] };
export const EDITORA_MSP: EditoraModel = { id: 'mauricio-sousa', value: 'Mauricio de Sousa Produções', quadrinhos: [] };
export const EDITORA_CIA_DAS_LETRAS: EditoraModel = { id: 'companhia-das-letras', value: 'Companhia das Letras', quadrinhos: [] };
export const EDITORA_JBC: EditoraModel = { id: 'jbc', value: 'Editora JBC', quadrinhos: [] };

export const MOCK_EDITORAS: EditoraModel[] = [
  EDITORA_DC,
  EDITORA_MARVEL,
  EDITORA_VERTIGO,
  EDITORA_DARK_HORSE,
  EDITORA_IMAGE,
  EDITORA_MSP,
  EDITORA_CIA_DAS_LETRAS,
  EDITORA_JBC,
];

export const MOCK_QUADRINHOS: QuadrinhoModel[] = [
  {
    titulo: 'Batman: O Cavaleiro das Trevas',
    editora: EDITORA_DC,
    favorito: true,
    imagem:
      'https://upload.wikimedia.org/wikipedia/en/b/b2/Batman_The_Dark_Knight_Returns_1_%28February_1986%29.jpg',
  },
  {
    titulo: 'Watchmen',
    editora: EDITORA_DC,
    favorito: false,
    imagem: 'https://upload.wikimedia.org/wikipedia/en/a/a2/Watchmen%2C_issue_1.jpg',
  },
  {
    titulo: 'Sandman: Prelúdios e Noturnos',
    editora: EDITORA_VERTIGO,
    favorito: true,
    imagem:
      'https://upload.wikimedia.org/wikipedia/en/8/85/Sandman_no.1_%28Modern_Age%29.comiccover.jpg',
  },
  {
    titulo: 'V de Vingança',
    editora: EDITORA_VERTIGO,
    favorito: false,
    imagem: 'https://upload.wikimedia.org/wikipedia/en/c/c0/V_for_vendettax.jpg',
  },
  {
    titulo: 'Guerra Civil',
    editora: EDITORA_MARVEL,
    favorito: false,
    imagem: 'https://upload.wikimedia.org/wikipedia/en/2/23/Civil_War_7.jpg',
  },
  {
    titulo: 'Homem-Aranha Ultimate',
    editora: EDITORA_MARVEL,
    favorito: true,
    imagem:
      'https://upload.wikimedia.org/wikipedia/en/9/96/Ultimate_Spider-Man_%28October_2000%29_-1.jpg',
  },
  {
    titulo: 'Surpreendentes X-Men',
    editora: EDITORA_MARVEL,
    favorito: false,
    imagem: 'https://upload.wikimedia.org/wikipedia/en/a/a7/Astonishing_X-Men-_Second_Stage.jpg',
  },
  {
    titulo: 'Sin City: A Cidade do Pecado',
    editora: EDITORA_DARK_HORSE,
    favorito: false,
    imagem: 'https://upload.wikimedia.org/wikipedia/en/d/da/Sin_City_Hard_Goodbye.jpg',
  },
  {
    titulo: 'Hellboy: Os Lobos de São Estêvão',
    editora: EDITORA_DARK_HORSE,
    favorito: false,
    imagem: 'https://upload.wikimedia.org/wikipedia/en/7/7f/Hellboy_The_Wolves_of_St_August.jpg',
  },
  {
    titulo: 'Saga',
    editora: EDITORA_IMAGE,
    favorito: true,
    imagem: 'https://upload.wikimedia.org/wikipedia/en/7/78/Saga1coverByFionaStaples.jpg',
  },
  {
    titulo: 'The Walking Dead',
    editora: EDITORA_IMAGE,
    favorito: false,
    imagem: 'https://upload.wikimedia.org/wikipedia/en/c/cf/WalkingDead1.jpg',
  },
  {
    titulo: 'Turma da Mônica',
    editora: EDITORA_MSP,
    favorito: true,
    imagem: "https://upload.wikimedia.org/wikipedia/en/2/20/Monica's_gang_EN.JPG",
  },
  // {
  //   titulo: 'Maus',
  //   editora: EDITORA_CIA_DAS_LETRAS,
  //   favorito: false,
  //   imagem: 'https://upload.wikimedia.org/wikipedia/en/7/7d/Maus_%28volume_1%29_cover.jpg',
  // },
  {
    titulo: 'Akira',
    editora: EDITORA_JBC,
    favorito: false,
    imagem:
      'https://upload.wikimedia.org/wikipedia/en/7/70/Akira_Volume_1_Cover_Japanese_Version_%28Manga%29.jpg',
  },
];
