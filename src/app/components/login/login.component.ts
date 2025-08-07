import { Component } from '@angular/core';

import { Route, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AutenticacionService } from '../../servicios/autentication.service';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  usuario:string ='';
  password:string ='';
  error:string ='';

  constructor(private authServicio: AutenticacionService, private router:Router){


  }

  login=()=>{
  
    const sesionExitosa = this.authServicio.login(this.usuario, this.password);

    if(sesionExitosa){
      const redireccion = localStorage.getItem('redirectUrl') || '/empleados';
      localStorage.removeItem('redirectUrl');
      this.router.navigateByUrl(redireccion)
    }else{
      this.error="Usuario y contraseña incorrectos";
    }
  
  }



}