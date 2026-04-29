import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  usuario: string = '';
  clave: string = '';

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  // Comprueba las credenciales contra el back-end y guarda la sesion en localStorage
  login() {
    this.apiService.login(this.usuario, this.clave).subscribe(
      (response) => {
        console.log('Respuesta de autenticacion:', response);
        if (response.message === 'Usuario autenticado correctamente') {
          // Guardar la informacion del usuario en localStorage para reutilizarla en la app
          localStorage.setItem('usuario', JSON.stringify(response.usuario));
          alert('Sesion Iniciada correctamente');
          this.router.navigate(['/tabs/tab1']);  // Redirige al inicio si el login es correcto
          this.usuario = this.clave = '';
        } else {
          alert('Error en la autenticacion');
        }
      },
      (error) => {
        console.error('Error en la autenticacion:', error);
        alert('Credenciales incorrectas');
      }
    );
  }

  // Limpia el contenido de ambos inputs del formulario
  borrarTextoInputs(){
    this.usuario = this.clave = '';
  }
}
