import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Factura } from '../models/factura.model';

@Injectable({ providedIn: 'root' })
export class FacturaServices {
  private apiUrl = 'https://localhost:44387/api/Lookup/clientes';

  constructor(private http: HttpClient) {}

  getClientes(): Observable<Factura[]> {
    return this.http.get<Factura[]>(this.apiUrl);
  }
}
