import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { ListarClientes } from './clientes/listar-clientes/listar-clientes';
import { ListarProductos } from './productos/listar-productos/listar-productos';
import { CrearFactura } from './facturas/crear-factura/crear-factura';

export const routes: Routes = [
  { path: 'clientes', component: ListarClientes },
  { path: 'productos', component: ListarProductos },
  { path: 'facturas', component: CrearFactura },

  // ruta por defecto
  { path: '', redirectTo: 'clientes', pathMatch: 'full' }
];
