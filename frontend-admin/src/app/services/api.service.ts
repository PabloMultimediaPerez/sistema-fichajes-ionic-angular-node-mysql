import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8080';  // URL del back-end de Node.js

  constructor(private http: HttpClient) {}

  // Metodo para obtener la lista de usuarios registrados
  getUsuarios(): Observable<any> {
    return this.http.get(`${this.apiUrl}/usuarios`);
  }

  // Actualiza el nombre y el nombre de usuario del registro seleccionado
  putUsuarioById(idUsuario: number, nombre: string, usuario: string): Observable<any> {
    const body = { Nombre: nombre, Usuario: usuario };
    return this.http.put(`${this.apiUrl}/usuarios/${idUsuario}`, body);
  }

  // Elimina un usuario concreto a partir de su identificador
  deleteUsuarioById(idUsuario: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/usuarios/${idUsuario}`);
  }

  // Crea un usuario nuevo con los datos introducidos en el formulario
  postUsuario(nombre: string, usuario: string, clave: string): Observable<any> {
    const body = { Nombre: nombre, Usuario: usuario, Clave: clave };
    return this.http.post(`${this.apiUrl}/usuarios`, body);
  }

  // Metodo para obtener todos los trabajos disponibles
  getTrabajos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/trabajos`);
  }

  // Actualiza el nombre de un trabajo existente
  putTrabajoById(idTrabajo: number, nombre: string): Observable<any> {
    const body = { Nombre: nombre };
    return this.http.put(`${this.apiUrl}/trabajos/${idTrabajo}`, body);
  }

  // Elimina el trabajo indicado por su id
  deleteTrabajoById(idTrabajo: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/trabajos/${idTrabajo}`);
  }

  // Crea un trabajo nuevo dentro del sistema
  postTrabajo(nombre: string): Observable<any> {
    const body = { Nombre: nombre };
    return this.http.post(`${this.apiUrl}/trabajos`, body);
  }

  // Metodo para obtener todos los fichajes registrados en el sistema
  getFichajes(): Observable<any> {
    return this.http.get(`${this.apiUrl}/fichajes`);
  }
}
