import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Producto {
  nombre: string;
  cantidad: number;
  precio: number;
}

@Component({
  selector: 'app-inventario-inicio',
  standalone: true, 
  templateUrl: './inventario-inicio.html',
  styleUrls: ['./inventario-inicio.css'],
  imports: [FormsModule, CommonModule] 
})
export class InventarioInicioComponent {
  productos: Producto[] = [];
  nuevoProducto: Producto = { nombre: '', cantidad: 0, precio: 0 };

  agregarProducto() {
    if (this.nuevoProducto.nombre && this.nuevoProducto.cantidad > 0 && this.nuevoProducto.precio > 0) {
      this.productos.push({ ...this.nuevoProducto });
      this.nuevoProducto = { nombre: '', cantidad: 0, precio: 0 };
    } else {
      alert('Por favor llena todos los campos correctamente');
    }
  }

  eliminarProducto(index: number) {
    this.productos.splice(index, 1);
  }
}
