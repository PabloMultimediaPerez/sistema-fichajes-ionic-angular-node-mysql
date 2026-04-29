import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';
import { Capacitor } from '@capacitor/core';
import { Geolocation } from '@capacitor/geolocation';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss']
})
export class Tab2Page {
  trabajos: any[] = [];  // Almacena los trabajos disponibles
  fichajes: any[] = [];  // Almacena todos los fichajes obtenidos del servidor
  fichajesRecientes: any[] = [];  // Almacena los fichajes de las ultimas 12 horas
  job: string = '';
  jobId: any;
  latitud: number | null = null;
  longitud: number | null = null;
  usuario: any;  // Almacena la informacion del usuario autenticado
  numeroFichajes: number = 0;  // Almacena el numero de fichajes activos del usuario

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}
  
  ngOnInit() {
    this.obtenerTrabajos();
  }

  ionViewWillEnter() {
    this.cargarUsuario();
    this.obtenerFichajes();  // Actualiza los fichajes cada vez que se accede al tab
  }

  // Obtiene el usuario guardado en localStorage para trabajar con su sesion
  cargarUsuario() {
    const usuarioData = localStorage.getItem('usuario');
    if (!usuarioData) {
      alert('Inicia Sesion antes de realizar un registro');
      this.router.navigate(['tabs/login']);  // Redirige a login si no hay usuario en localStorage
      return;
    }
    this.usuario = JSON.parse(usuarioData);  // Obtiene la informacion del usuario actual
  }

  // Obtiene del servidor la lista de trabajos disponibles para fichar
  obtenerTrabajos() {
    this.apiService.getTrabajos().subscribe(
      (data) => {        
        this.trabajos = data; // Asignamos los trabajos a la variable
        if(this.trabajos.length == 0){ // Avisamos al usuario en caso de no haber trabajos disponibles
          alert('No hay trabajos disponibles vuelva mas tarde');
        }
      },
      (error) => {
        console.error('Error al obtener trabajos:', error);
      }
    );
  }

  // Obtiene todos los fichajes y comprueba si alguno debe finalizarse automaticamente
  obtenerFichajes() {
    this.apiService.getFichajes().subscribe(
      (data) => {
        const ahora = new Date();
        this.fichajes = Array.isArray(data) ? data : [];  // Almacena todos los fichajes en la variable

        // Verifica cada fichaje activo para finalizarlo si ha superado las 12 horas
        this.fichajes.forEach(fichaje => {
          if (!fichaje.FechaHoraSalida) {  // Si el fichaje esta activo
            const fechaEntrada = new Date(fichaje.FechaHoraEntrada);
            const tiempoTranscurrido = ahora.getTime() - fechaEntrada.getTime();
            
            // Verifica si han pasado 12 horas
            if (tiempoTranscurrido >= 12 * 60 * 60 * 1000) {
              const horasTrabajadas = Math.round(tiempoTranscurrido / (1000 * 60 * 60));
              this.finalizarFichajeAutomatica(fichaje.IdFichaje, horasTrabajadas);
            }
          }
        });

        this.actualizarFichajesActivos();  // Calcula el numero de fichajes activos
        this.filtrarFichajesRecientes();  // Filtra los fichajes de las ultimas 12 horas
      },
      (error) => {
        console.error('Error al obtener fichajes:', error);
      }
    );
  }

  // Obtiene las coordenadas del dispositivo y diferencia entre navegador y movil
  async obtenerCoordenadas(): Promise<boolean> {
    if (Capacitor.getPlatform() === 'web') {
      return this.obtenerCoordenadasWeb();
    }

    try {
      const permisos = await Geolocation.checkPermissions();
      let permisoUbicacion = permisos.location;

      if (permisoUbicacion === 'prompt') {
        const solicitud = await Geolocation.requestPermissions();
        permisoUbicacion = solicitud.location;
      }

      if (permisoUbicacion !== 'granted') {
        alert('La ubicacion esta bloqueada. El fichaje se guardara sin coordenadas.');
        this.latitud = null;
        this.longitud = null;
        return false;
      }

      const coordinates = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      });

      this.latitud = coordinates.coords.latitude;
      this.longitud = coordinates.coords.longitude;
      return true;
    } catch (error: any) {
      alert(`${this.obtenerMensajeErrorGeolocalizacion(error)} El fichaje se guardara sin coordenadas.`);
      this.latitud = null;
      this.longitud = null;
      return false;
    }
  }

  // Version web de la geolocalizacion usando la API del navegador
  obtenerCoordenadasWeb(): Promise<boolean> {
    if (!navigator.geolocation) {
      alert('Este navegador no soporta geolocalizacion. El fichaje se guardara sin coordenadas.');
      this.latitud = null;
      this.longitud = null;
      return Promise.resolve(false);
    }

    return new Promise<boolean>((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (coordinates) => {
          this.latitud = coordinates.coords.latitude;
          this.longitud = coordinates.coords.longitude;
          resolve(true);
        },
        (error) => {
          alert(`${this.obtenerMensajeErrorGeolocalizacion(error)} El fichaje se guardara sin coordenadas.`);
          this.latitud = null;
          this.longitud = null;
          resolve(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 15000,
          maximumAge: 0,
        }
      );
    });
  }

  // Devuelve un mensaje entendible segun el tipo de error de geolocalizacion
  obtenerMensajeErrorGeolocalizacion(error: any): string {
    if (error?.code === 1) {
      return 'La geolocalizacion esta bloqueada. Debes permitir la ubicacion para localhost en el navegador o en los ajustes del dispositivo.';
    }

    if (error?.code === 2) {
      return 'No se pudo determinar tu ubicacion actual.';
    }

    if (error?.code === 3) {
      return 'La ubicacion ha tardado demasiado en responder. Activa la ubicacion del dispositivo y vuelve a intentarlo.';
    }

    return error?.message || 'No se pudo obtener la geolocalizacion del dispositivo.';
  }

  // Cuenta solo los fichajes activos del usuario actual
  actualizarFichajesActivos() {
    const idUsuario = this.usuario.IdUsuario;
    this.numeroFichajes = this.fichajes.filter(
      (fichaje) => fichaje.IdUsuario === idUsuario && !fichaje.FechaHoraSalida
    ).length;
  }

  // Filtra los fichajes que han sido realizados en las ultimas 12 horas
  filtrarFichajesRecientes() {
    const ahora = new Date();
    const hace12Horas = new Date(ahora.getTime() - 12 * 60 * 60 * 1000);

    this.fichajesRecientes = this.fichajes.filter((fichaje) => {
      const fechaEntrada = new Date(fichaje.FechaHoraEntrada);
      return fechaEntrada >= hace12Horas && fechaEntrada <= ahora;
    });
  }
  
  // Inicia un fichaje nuevo para el trabajo seleccionado por el usuario
  async iniciarFichaje(event: Event) {
    const idUsuario = this.usuario.IdUsuario;

    const target = event.target as HTMLButtonElement;
    this.job = target.value; 

    await this.obtenerCoordenadas();

    const ahora = new Date();  // Fecha y hora actuales
  
    this.apiService.getIdTrabajosByNombre(this.job).subscribe(
      (data) => {
        this.jobId = data.IdTrabajo;  // Asigna el resultado al trabajo encontrado
  
        this.apiService.iniciarFichaje(ahora, this.jobId, idUsuario, this.latitud, this.longitud).subscribe(    
          (response) => {
            console.log('Respuesta de inicio de fichaje:', response);
            this.obtenerFichajes();  // Actualiza la lista de fichajes y cuenta los activos
          },
          (error) => {
            console.error('Error en la inicializacion:', error);
          }
        );
      },
      (error) => {
        console.error('Error al obtener el trabajo:', error);
      }
    );
  }

  // Finaliza automaticamente los fichajes que superan el limite de 12 horas
  finalizarFichajeAutomatica(idFichaje: number, horasTrabajadas: number) {
    const ahora = new Date();  // Fecha y hora actuales

    this.apiService.finalizarFichaje(ahora, horasTrabajadas, idFichaje).subscribe(
      () => {
        console.log(`Fichaje ${idFichaje} finalizado automaticamente tras 12 horas.`);
        this.obtenerFichajes();  // Actualiza la lista de fichajes y cuenta los activos
      },
      (error) => {
        console.error(`Error al finalizar automaticamente el fichaje ${idFichaje}:`, error);
      }
    );
  }

  // Metodo para finalizar manualmente los fichajes recientes del usuario actual
  finalizarFichajesRecientes() {
    const idUsuario = this.usuario.IdUsuario;
    const ahora = new Date();  // Hora actual

    // Filtrar los fichajes recientes que pertenezcan al usuario actual y esten activos
    const fichajesUsuario = this.fichajesRecientes.filter(
      fichaje => fichaje.IdUsuario === idUsuario && !fichaje.FechaHoraSalida
    );
    
    if(fichajesUsuario.length === 0){
      alert('Este usuario no tiene fichajes activos por finalizar');
      this.router.navigate(['/tabs/tab1']);  // Redirige al inicio si el usuario no tiene fichajes
    }

    fichajesUsuario.forEach(fichaje => {
      const fechaEntrada = new Date(fichaje.FechaHoraEntrada);
      const horasTrabajadas = Math.round(Math.abs((ahora.getTime() - fechaEntrada.getTime()) / (1000 * 60 * 60))); 
      
      this.apiService.finalizarFichaje(ahora, horasTrabajadas, fichaje.IdFichaje).subscribe(
        () => {
          console.log(`Fichaje ${fichaje.IdFichaje} finalizado correctamente.`);
          this.obtenerFichajes();  // Actualiza la lista de fichajes y cuenta los activos
        },
        (error) => {
          console.error(`Error al finalizar el fichaje ${fichaje.IdFichaje}:`, error);
        }
      );
    });
  }
}
