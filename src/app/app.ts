import { Component } from '@angular/core';
import { InventarioInicioComponent } from './components/inventario/inventario-inicio/inventario-inicio';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [InventarioInicioComponent] 
})
export class AppComponent {
  title = 'Gestión de Inventario';
}
