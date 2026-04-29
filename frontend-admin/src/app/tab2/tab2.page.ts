import { Component, HostListener } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss']
})
export class Tab2Page {
  usuarios: any[] = [];  // Almacena los usuarios

  modoEdicion: boolean = false;

  user: string = ''; // usuario del input para hacer el put
  idusuario: number = 0; // idusuario del input para hacer el put
  nombre: string = ''; // nombre del input para hacer el put
    
  isMobileScreen = window.innerWidth < 700; // Variable para controlar si la pantalla es pequena

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.obtenerUsuarios();
  }

  // Escucha el evento de redimensionamiento para actualizar isMobileScreen
  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    this.isMobileScreen = window.innerWidth < 700;
  }

  // Alterna la visibilidad de los detalles del usuario
  toggleDetalles(usuario: any): void {
    usuario.mostrarDetalles = !usuario.mostrarDetalles;
  }

  // Alterna la visibilidad del menu desplegable
  toggleMenu(usuario: any): void {
    usuario.menuAbierto = !usuario.menuAbierto;
  }

  // Obtiene todos los usuarios registrados para mostrarlos en pantalla
  obtenerUsuarios() {
    this.apiService.getUsuarios().subscribe(
      (data) => {
        this.usuarios = data; // Asignamos los usuarios a la variable
        if(this.usuarios.length == 0){ // Avisamos al usuario en caso de no haber usuarios disponibles
          alert('No hay usuarios registrados en estos momentos');
        }
      },
      (error) => {
        console.error('Error al obtener usuarios:', error);
      }
    );
  }

  // Funcion para borrar el usuario seleccionado
  borrarUsuario(idUsuario: number) {
    if (confirm('Estas seguro de que deseas eliminar este usuario?')) {
      this.apiService.deleteUsuarioById(idUsuario).subscribe(
        () => {
          console.log(`Usuario ${idUsuario} eliminado correctamente.`);
          this.usuarios = this.usuarios.filter(usuario => usuario.IdUsuario !== idUsuario); // Actualiza la lista en la vista
        },
        (error) => {
          console.error(`Error al eliminar el usuario ${idUsuario}:`, error);
        }
      );
    }
  }

  // Activa el modo de edicion y conserva los valores actuales del usuario
  entrarModoEdicion(usuario: any) {
    usuario.modoEdicion = true;
    usuario.editNombre = usuario.Nombre;  // Almacena temporalmente el nombre para editar
    usuario.editUsuario = usuario.Usuario;  // Almacena temporalmente el usuario para editar
  }

  // Guarda los cambios realizados sobre el usuario y sale del modo de edicion
  guardarCambios(usuario: any) {
    this.apiService.putUsuarioById(usuario.IdUsuario, usuario.editNombre, usuario.editUsuario).subscribe(
      () => {
        console.log(`Usuario ${usuario.IdUsuario} actualizado correctamente.`);
        usuario.Nombre = usuario.editNombre; // Actualiza los datos visibles despues de la edicion
        usuario.Usuario = usuario.editUsuario;
        usuario.modoEdicion = false;  // Desactiva el modo de edicion
      },
      (error) => {
        console.error(`Error al actualizar el Usuario ${usuario.IdUsuario}:`, error);
      }
    );
  }

  // Cancela la edicion sin guardar y elimina los valores temporales creados para ella
  cancelarEdicion(usuario: any) {
    usuario.modoEdicion = false;  // Sal del modo de edicion
    delete usuario.editNombre;     // Limpia el valor temporal del nombre
    delete usuario.editUsuario;    // Limpia el valor temporal del usuario
  }
}
