import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
})
export class Tab4Page implements OnInit {
  fichajes: any[] = [];  // Almacena todos los fichajes obtenidos del servidor
  trabajos: any[] = [];  // Almacena los trabajos disponibles
  usuarios: any[] = [];  // Almacena los usuarios disponibles
  fichajesConTrabajoUsuario: any[] = [];  // Almacena los fichajes enriquecidos con trabajo y usuario
  geolocationCache: Map<string, string> = new Map();  // Cache para las direcciones obtenidas por coordenadas

  results: any[] = [];
  searchQuery: string = '';
  showResults: boolean = true;
  usuarioSeleccionado: any = null;
  fichajesFiltrados: any[] = [];

  aplicarFiltroEntrada: boolean = false;
  aplicarFiltroSalida: boolean = false;
  fechaHoraEntradaSeleccionada: string | null = null;
  fechaHoraSalidaSeleccionada: string | null = null;

  constructor(private apiService: ApiService, private http: HttpClient) {}

  ngOnInit() {
    this.cargarDatos();
  }

  // Carga en paralelo fichajes, trabajos y usuarios para preparar la vista administrativa
  async cargarDatos() {
    try {
      const [fichajes, trabajos, usuarios] = await Promise.all([
        this.apiService.getFichajes().toPromise(),
        this.apiService.getTrabajos().toPromise(),
        this.apiService.getUsuarios().toPromise(),
      ]);

      this.trabajos = trabajos;
      this.usuarios = usuarios;

      this.fichajes = await this.procesarFichajes(fichajes);

      // Asocia a cada fichaje su nombre de trabajo y su nombre de usuario para mostrarlo en pantalla
      this.fichajesConTrabajoUsuario = this.fichajes.map((fichaje) => {
        const trabajo = this.trabajos.find((t) => t.IdTrabajo === fichaje.IdTrabajo);
        const usuario = this.usuarios.find((u) => u.IdUsuario === fichaje.IdUsuario);
        return {
          ...fichaje,
          FechaHoraEntradaISO: fichaje.FechaHoraEntrada, // Guardamos la fecha en formato original para comparar filtros
          FechaHoraSalidaISO: fichaje.FechaHoraSalida ? fichaje.FechaHoraSalida : null,
          FechaHoraEntrada: this.formatearFecha(new Date(fichaje.FechaHoraEntrada)), // Solo para mostrar
          FechaHoraSalida: fichaje.FechaHoraSalida
            ? this.formatearFecha(new Date(fichaje.FechaHoraSalida))
            : 'Sin finalizar', // Solo para mostrar
          NombreTrabajo: trabajo ? trabajo.Nombre : 'Trabajo desconocido',
          Usuario: usuario ? usuario.Usuario : 'Usuario desconocido',
        };
      });

      this.fichajesFiltrados = [...this.fichajesConTrabajoUsuario];
    } catch (error) {
      console.error('Error al cargar los datos:', error);
    }
  }

  // Procesa cada fichaje para resolver la direccion a partir de sus coordenadas
  async procesarFichajes(fichajes: any[]): Promise<any[]> {
    const localCache = JSON.parse(localStorage.getItem('geolocationCache') || '{}');
    this.geolocationCache = new Map(Object.entries(localCache));

    const procesados = await Promise.all(
      fichajes.map(async (fichaje) => {
        if (fichaje.GeolocalizacionLatitud && fichaje.GeolocalizacionLongitud) {
          const key = `${fichaje.GeolocalizacionLatitud},${fichaje.GeolocalizacionLongitud}`;
          if (this.geolocationCache.has(key)) {
            fichaje.GeolocalizacionLugar = this.geolocationCache.get(key);
          } else {
            fichaje.GeolocalizacionLugar = await this.obtenerDireccion(fichaje);
            this.geolocationCache.set(key, fichaje.GeolocalizacionLugar);
          }
        } else {
          fichaje.GeolocalizacionLugar = 'Ubicacion desconocida';
        }

        return fichaje;
      })
    );

    localStorage.setItem('geolocationCache', JSON.stringify(Object.fromEntries(this.geolocationCache)));

    return procesados;
  }

  // Obtiene una direccion legible a partir de la latitud y longitud de un fichaje
  obtenerDireccion(fichaje: any): Promise<string> {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${fichaje.GeolocalizacionLatitud}&lon=${fichaje.GeolocalizacionLongitud}&addressdetails=1`;

    return new Promise((resolve) => {
      this.http.get(url).subscribe(
        (response: any) => {
          resolve(response.display_name || 'Ubicacion desconocida');
        },
        () => {
          resolve('Ubicacion desconocida');
        }
      );
    });
  }

  // Formatea las fechas para mostrarlas de forma mas clara en la interfaz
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

  // Guarda la fecha de entrada seleccionada y reaplica los filtros
  onFechaEntradaChange(event: any) {
    this.fechaHoraEntradaSeleccionada = event.detail.value;
    this.aplicarFiltros();
  }

  // Guarda la fecha de salida seleccionada y reaplica los filtros
  onFechaSalidaChange(event: any) {
    this.fechaHoraSalidaSeleccionada = event.detail.value;
    this.aplicarFiltros();
  }

  // Activa o desactiva el filtro por fecha de entrada segun el estado del toggle
  toggleFiltroEntrada(event: any) {
    const checked = event.detail.checked;
    this.aplicarFiltroEntrada = checked;
  
    const hayResultados = this.aplicarFiltros();
    if (!hayResultados) {
      this.aplicarFiltroEntrada = false; // Desactiva el filtro internamente.
      event.target.checked = false; // Desactiva el toggle visualmente.
      alert('No se encontraron fichajes que coincidan con los filtros seleccionados.');
    }
  }

  // Activa o desactiva el filtro por fecha de salida segun el estado del toggle
  toggleFiltroSalida(event: any) {
    const checked = event.detail.checked;
    this.aplicarFiltroSalida = checked;
  
    const hayResultados = this.aplicarFiltros();
    if (!hayResultados) {
      this.aplicarFiltroSalida = false; // Desactiva el filtro internamente.
      event.target.checked = false; // Desactiva el toggle visualmente.
      alert('No se encontraron fichajes que coincidan con los filtros seleccionados.');
    }
  }

  // Aplica de forma conjunta el filtro por usuario, entrada y salida
  aplicarFiltros() {
    const filtrados = this.fichajesConTrabajoUsuario.filter((fichaje) => {
      const cumpleUsuario = this.usuarioSeleccionado
        ? fichaje.IdUsuario === this.usuarioSeleccionado.IdUsuario
        : true;
  
      const entrada = this.aplicarFiltroEntrada && this.fechaHoraEntradaSeleccionada
        ? Date.parse(this.fechaHoraEntradaSeleccionada)
        : null;
  
      const salida = this.aplicarFiltroSalida && this.fechaHoraSalidaSeleccionada
        ? Date.parse(this.fechaHoraSalidaSeleccionada)
        : null;
  
      const entradaFichaje = Date.parse(fichaje.FechaHoraEntradaISO);
      const salidaFichaje = fichaje.FechaHoraSalidaISO
        ? Date.parse(fichaje.FechaHoraSalidaISO)
        : null;
  
      const cumpleEntrada = entrada === null || (!isNaN(entradaFichaje) && entradaFichaje >= entrada);
      const cumpleSalida = salida === null || (salidaFichaje !== null && salidaFichaje <= salida);
  
      return cumpleUsuario && cumpleEntrada && cumpleSalida;
    });
  
    if (filtrados.length === 0) {
      return false; // Indica que no hay resultados.
    }
  
    this.fichajesFiltrados = filtrados; // Actualiza la lista solo si hay resultados
    return true; // Indica que hay resultados.
  }

  // Filtra sugerencias de usuarios segun el texto escrito en el buscador
  handleInput(event: any) {
    const query = event.target.value.toLowerCase();
    if (query.trim() === '') {
      this.results = [];
      this.showResults = false;
      this.usuarioSeleccionado = null;
      this.aplicarFiltros();
      return;
    }

    this.results = this.usuarios.filter((user) =>
      user.Usuario.toLowerCase().includes(query)
    );
    this.showResults = true;
  }

  // Selecciona un usuario del buscador y aplica el filtro sobre sus fichajes
  selectResult(result: any) {
    this.searchQuery = result.Usuario;
    this.results = [];
    this.showResults = false;
    this.usuarioSeleccionado = result;
  
    const hayResultados = this.aplicarFiltros();
    if (!hayResultados) {
      this.usuarioSeleccionado = null; // Restablece el usuario seleccionado.
      this.searchQuery = ''; // Limpia la barra de busqueda.
      alert(`No se encontraron fichajes para el usuario "${result.Usuario}".`);
    }
  }
}
