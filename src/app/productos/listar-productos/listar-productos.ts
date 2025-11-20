import { Component, OnInit } from '@angular/core';
import { ProductosServices } from '../../services/productos.services';
import { Producto } from '../../models/producto.model';

@Component({
  selector: 'app-listar-productos',
  imports: [],
  templateUrl: './listar-productos.html',
  styleUrl: './listar-productos.css',
})
export class ListarProductos implements OnInit{
  productos: Producto[] = [];
  cargando = true;

  constructor(private productosService: ProductosServices) {}

  ngOnInit(): void {
    this.productosService.getProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar productos', err);
        this.cargando = false;
      }
    });
  }
}
