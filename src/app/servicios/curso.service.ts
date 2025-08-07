import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CursoService {

  private API_CURSO = "https://app-web2-2f800-default-rtdb.firebaseio.com";

  constructor(private http: HttpClient) {}

  guardarCliente(curso: any): Observable<any> {
    return this.http.post(`${this.API_CURSO}/cursos.json`, curso);
  }

  getClientes(): Observable<any> {
    return this.http.get(`${this.API_CURSO}/cursos.json`);
  }

  eliminarCliente(id: string): Observable<any> {
    return this.http.delete(`${this.API_CURSO}/cursos/${id}.json`);
  }
}
