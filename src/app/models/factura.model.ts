import { DetalleFactura } from "./detalleFactura.model";

export interface Factura {
  idCliente: number;
  fecha: string;
  detalles: DetalleFactura[];
}