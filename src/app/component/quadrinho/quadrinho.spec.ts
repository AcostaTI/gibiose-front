import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Quadrinho } from './quadrinho';

describe('Quadrinho', () => {
  let component: Quadrinho;
  let fixture: ComponentFixture<Quadrinho>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Quadrinho],
    }).compileComponents();

    fixture = TestBed.createComponent(Quadrinho);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
