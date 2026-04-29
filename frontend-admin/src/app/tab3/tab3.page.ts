import { Component, HostListener } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss']
})
export class Tab3Page {
  trabajos: any[] = [];  // Almacena los trabajos

  modoEdicion: boolean = false;

  idtrabajo: number = 0; // idtrabajo del input para hacer el put
  nombre: string = ''; // nombre del input para hacer el put
    
  isMobileScreen = window.innerWidth < 700; // Variable para controlar si la pantalla es pequena

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.obtenerTrabajos();
  }

  // Escucha el evento de redimensionamiento para actualizar isMobileScreen
  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.isMobileScreen = window.innerWidth < 700;
  }

  // Alterna la visibilidad de los detalles del trabajo
  toggleDetalles(trabajo: any): void {
    trabajo.mostrarDetalles = !trabajo.mostrarDetalles;
  }

  // Alterna la visibilidad del menu desplegable
  toggleMenu(trabajo: any): void {
    trabajo.menuAbierto = !trabajo.menuAbierto;
  }

  // Obtiene del servidor la lista de trabajos disponibles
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

  // Funcion para borrar el trabajo seleccionado
  borrarTrabajo(idTrabajo: number) {
    if (confirm('Estas seguro de que deseas eliminar este trabajo?')) {
      this.apiService.deleteTrabajoById(idTrabajo).subscribe(
        () => {
          console.log(`Trabajo ${idTrabajo} eliminado correctamente.`);
          this.trabajos = this.trabajos.filter(trabajo => trabajo.IdTrabajo !== idTrabajo); // Actualiza la lista en la vista
        },
        (error) => {
          console.error(`Error al eliminar el trabajo ${idTrabajo}:`, error);
        }
      );
    }
  }

  // Activa el modo de edicion y conserva el nombre actual del trabajo
  entrarModoEdicion(trabajo: any) {
    trabajo.modoEdicion = true;
    trabajo.editNombre = trabajo.Nombre;  // Almacena temporalmente el nombre para editar
  }

  // Guarda los cambios realizados sobre el trabajo y sale del modo de edicion
  guardarCambios(trabajo: any) {
    this.apiService.putTrabajoById(trabajo.IdTrabajo, trabajo.editNombre).subscribe(
      () => {
        console.log(`Trabajo ${trabajo.IdTrabajo} actualizado correctamente.`);
        trabajo.Nombre = trabajo.editNombre; // Actualiza los datos visibles despues de la edicion
        trabajo.modoEdicion = false;  // Desactiva el modo de edicion
      },
      (error) => {
        console.error(`Error al actualizar el Trabajo ${trabajo.IdTrabajo}:`, error);
      }
    );
  }

  // Cancela la edicion sin guardar y elimina el valor temporal creado para ella
  cancelarEdicion(trabajo: any) {
    trabajo.modoEdicion = false;  // Sal del modo de edicion
    delete trabajo.editNombre;     // Limpia el valor temporal del nombre
  }
}
