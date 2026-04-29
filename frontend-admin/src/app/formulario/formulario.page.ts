import { Component, OnInit } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.page.html',
  styleUrls: ['./formulario.page.scss'],
})
export class FormularioPage implements OnInit {
  nombre: string = '';
  usuario: string = '';
  clave: string = '';

  nombreTrabajo: string = '';

  esUsuario: boolean = false;

  constructor(
    private apiService: ApiService,
    private router: Router,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      if (params['tipo'] === 'usuario') {
        this.esUsuario = true;
      } else if (params['tipo'] === 'trabajo') {
        this.esUsuario = false;
      }
    });
  }

  anyadirUsuario() {
    this.apiService.postUsuario(this.nombre, this.usuario, this.clave).subscribe(
      (response) => {
        console.log('Respuesta de autenticación:', response);

        alert('Usuario añadido correctamente');

        // Redirigir a la página de Tab1
        this.router.navigate(['/tabs/tab2']);
        this.nombre = this.usuario = this.clave = '';
      },
      (error) => {
        console.error('Error al añadir usuario:', error);
        alert('Credenciales incorrectas');
      }
    );
  }

  anyadirTrabajo() {
    this.apiService.postTrabajo(this.nombreTrabajo).subscribe(
      (response) => {
        console.log('Respuesta de autenticación:', response);

        alert('Trabajo añadido correctamente');

        // Redirigir a la página de Tab1
        this.router.navigate(['/tabs/tab3']);
        this.nombreTrabajo = '';
      },
      (error) => {
        console.error('Error al añadir trabajo:', error);
        alert('Credenciales incorrectas');
      }
    );
  }

  borrarTextoInputs(){
    this.nombre = this.usuario = this.clave = this.nombreTrabajo = '';
  }

}
