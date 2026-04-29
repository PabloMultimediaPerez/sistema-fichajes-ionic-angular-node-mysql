import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:8080';  // Cambia esto a tu URL si estas en un dispositivo fisico

  constructor(private http: HttpClient) {}

  // Formatea las fechas al formato que espera MySQL antes de enviarlas al back-end
  private formatearFechaMySQL(fecha: Date): string {
    const pad = (value: number) => value.toString().padStart(2, '0');

    return [
      fecha.getFullYear(),
      pad(fecha.getMonth() + 1),
      pad(fecha.getDate()),
    ].join('-') + ' ' + [
      pad(fecha.getHours()),
      pad(fecha.getMinutes()),
      pad(fecha.getSeconds()),
    ].join(':');
  }

  // Metodo para hacer login en el servidor de Node.js
  login(usuario: string, clave: string): Observable<any> {
    const body = { Usuario: usuario, Clave: clave };
    return this.http.post(`${this.apiUrl}/login`, body);
  }

  // Metodo para obtener todos los fichajes almacenados en el servidor
  getFichajes(): Observable<any> {
    return this.http.get(`${this.apiUrl}/fichajes`);
  }

  // Metodo para obtener todos los trabajos disponibles
  getTrabajos(): Observable<any> {
    return this.http.get(`${this.apiUrl}/trabajos`);
  }

  // Obtiene el identificador de un trabajo a partir de su nombre
  getIdTrabajosByNombre(nombre: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/trabajos/nombre/${nombre}`);
  }

  // Crea un fichaje nuevo enviando tambien las coordenadas si existen
  iniciarFichaje(fecha_hora_entrada: Date, trabajo: number, idUsuario: number, latitud: number | null, longitud: number | null): Observable<any> {
    const body = { FechaHoraEntrada: this.formatearFechaMySQL(fecha_hora_entrada), IdTrabajo: trabajo, IdUsuario: idUsuario, GeolocalizacionLatitud: latitud, GeolocalizacionLongitud: longitud };
    return this.http.post(`${this.apiUrl}/fichajes`, body);
  }

  // Finaliza un fichaje indicando fecha de salida y horas trabajadas
  finalizarFichaje(fecha_hora_salida: Date, horasTrabajadas: number, IdFichaje: number): Observable<any> {
    const body = { FechaHoraSalida: this.formatearFechaMySQL(fecha_hora_salida), HorasTrabajadas: horasTrabajadas };
    return this.http.put(`${this.apiUrl}/fichajes/finalizar/${IdFichaje}`, body);
  }

  // Obtiene los fichajes pertenecientes a un usuario concreto
  getFichajesByIdUsuario(IdUsuario: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/fichajes/usuario/${IdUsuario}`);
  }
}
