import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tab3',
  templateUrl: './tab3.page.html',
  styleUrls: ['./tab3.page.scss'],
})
export class Tab3Page {
  usuario: any;  // Almacena la informacion del usuario
  fichajes: any[] = []; // Almacena los fichajes filtrados
  trabajos: any[] = []; // Almacena los trabajos
  fichajesActivosConTrabajo: any[] = []; // Almacena fichajes activos con nombres de trabajo
  geolocationCache: Map<string, string> = new Map(); // Cache para direcciones geograficas

  constructor(private apiService: ApiService, private http: HttpClient, private router: Router) {}

  ionViewWillEnter() {
    this.cargarUsuario();
    if (this.usuario) {
      this.cargarDatos();
    }
  }

  // Recupera del almacenamiento local la informacion del usuario actual
  cargarUsuario() {
    const usuarioData = localStorage.getItem('usuario');
    if (!usuarioData) {
      alert('Inicia Sesion antes de consultar tus fichajes');
      this.router.navigate(['tabs/login']); // Redirige a login si no hay usuario en localStorage
      return;
    }
    this.usuario = JSON.parse(usuarioData); // Obtiene la informacion del usuario actual
  }

  // Carga en paralelo los fichajes del usuario y la lista de trabajos
  async cargarDatos() {
    try {
      const [fichajes, trabajos] = await Promise.all([this.obtenerFichajesByIdUsuario(), this.obtenerTrabajos()]);
      this.fichajes = fichajes;
      this.trabajos = trabajos;
      this.actualizarFichajesActivos();

      if (this.fichajesActivosConTrabajo.length === 0) {
        alert('No has hecho ningun fichaje en las ultimas 24 horas');
      }
    } catch (error) {
      console.error('Error al cargar los datos:', error);
    }
  }

  // Obtiene los fichajes del usuario, formatea fechas y resuelve la ubicacion de cada uno
  obtenerFichajesByIdUsuario(): Promise<any[]> {
    return new Promise((resolve, reject) => {
      this.apiService.getFichajesByIdUsuario(this.usuario.IdUsuario).subscribe(
        async (data) => {
          if (!Array.isArray(data)) {
            console.error('Respuesta inesperada al obtener fichajes del usuario:', data);
            resolve([]);
            return;
          }

          const today = new Date().toISOString().slice(0, 10);

          const fichajesProcesados = await Promise.all(
            data.map(async (fichaje: any) => {
              // Formatear fechas
              if (fichaje.FechaHoraEntrada) {
                const fechaEntrada = new Date(fichaje.FechaHoraEntrada);
                fichaje.FechaHoraEntrada = this.formatearFecha(fechaEntrada);
                if (fechaEntrada.toISOString().slice(0, 10) !== today) {
                  return null;
                }
              }
              if (fichaje.FechaHoraSalida) {
                const fechaSalida = new Date(fichaje.FechaHoraSalida);
                fichaje.FechaHoraSalida = this.formatearFecha(fechaSalida);
              } else {
                fichaje.FechaHoraSalida = 'Sin finalizar';
              }

              // Obtener ubicacion desde la cache o servicio
              const key = `${fichaje.GeolocalizacionLatitud},${fichaje.GeolocalizacionLongitud}`;
              fichaje.GeolocalizacionLugar = await this.obtenerDireccion(key, fichaje);

              return fichaje;
            })
          );

          resolve(fichajesProcesados.filter((fichaje) => fichaje)); // Eliminar nulos
        },
        (error) => {
          console.error('Error al obtener fichajes:', error);
          reject(error);
        }
      );
    });
  }

  // Obtiene todos los trabajos para poder asociar el nombre a cada fichaje
  obtenerTrabajos(): Promise<any[]> {
    return new Promise((resolve, reject) => {
      this.apiService.getTrabajos().subscribe(
        (data) => resolve(data),
        (error) => {
          console.error('Error al obtener trabajos:', error);
          reject(error);
        }
      );
    });
  }

  // Convierte una fecha en un texto legible para mostrarla en pantalla
  formatearFecha(fecha: Date): string {
    return fecha.toLocaleString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  }

  // Resuelve la direccion a partir de las coordenadas y reutiliza una cache local
  obtenerDireccion(key: string, fichaje: any): Promise<string> {
    if (!fichaje.GeolocalizacionLatitud || !fichaje.GeolocalizacionLongitud) {
      return Promise.resolve('Ubicacion no registrada');
    }

    if (this.geolocationCache.has(key)) {
      return Promise.resolve(this.geolocationCache.get(key) as string);
    }

    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${fichaje.GeolocalizacionLatitud}&lon=${fichaje.GeolocalizacionLongitud}&addressdetails=1`;

    return new Promise((resolve) => {
      this.http.get(url).subscribe(
        (response: any) => {
          const lugar = response.display_name || 'Ubicacion desconocida';
          this.geolocationCache.set(key, lugar); // Guardar en cache
          resolve(lugar);
        },
        () => {
          this.geolocationCache.set(key, 'Ubicacion desconocida'); // Guardar en cache incluso en caso de error
          resolve('Ubicacion desconocida');
        }
      );
    });
  }

  // Anade a cada fichaje el nombre del trabajo asociado para mostrarlo en la vista
  actualizarFichajesActivos() {
    this.fichajesActivosConTrabajo = this.fichajes.map((fichaje) => {
      const trabajo = this.trabajos.find((t) => t.IdTrabajo === fichaje.IdTrabajo);
      return {
        ...fichaje,
        NombreTrabajo: trabajo ? trabajo.Nombre : 'Trabajo desconocido',
        FechaHoraSalida: fichaje.FechaHoraSalida || 'Sin finalizar',
      };
    });
  }
}
