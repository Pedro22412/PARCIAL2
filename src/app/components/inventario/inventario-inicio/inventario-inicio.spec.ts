import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventarioInicio } from './inventario-inicio';

describe('InventarioInicio', () => {
  let component: InventarioInicio;
  let fixture: ComponentFixture<InventarioInicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventarioInicio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InventarioInicio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
