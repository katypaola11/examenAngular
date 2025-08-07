import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AutenticacionService } from '../../servicios/autentication.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink,CommonModule],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.css'
})
export class NavBarComponent {

  constructor(public authServicio:AutenticacionService, private router:Router){}

    cerrarSesion=()=>{
      this.authServicio.logout();
      this.router.navigateByUrl('/');
    }
  }


  [
    {
        "usuario": "Sebastian",
        "contraseña": "1234",
    },
    {
        "usuario": "Enrique", 
        "contraseña": "12345",
    },
    {
        "usuario": "Jorge",
        "contraseña": "123456" ,
    },
  ]
