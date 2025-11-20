
//Crear Modelos - Interfaces de cada servicio
export interface Cliente {
  id: number;
  razonSocial: string;
  tipoCliente: string;
  fechaCreacion: Date;
  rfc: string;
}