import { Component } from '@angular/core';
import { InicioComponent } from "../../components/inicio/inicio.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [InicioComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
