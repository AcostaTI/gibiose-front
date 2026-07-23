import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaQuadrinhos } from './lista-quadrinhos';

describe('ListaQuadrinhos', () => {
  let component: ListaQuadrinhos;
  let fixture: ComponentFixture<ListaQuadrinhos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaQuadrinhos],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaQuadrinhos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
