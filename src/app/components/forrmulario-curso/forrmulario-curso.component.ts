import { Component } from '@angular/core';
import { CursoService } from '../../servicios/curso.service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NombrePipe } from '../../pipes/nombre.pipe';

@Component({
  selector: 'app-formulario-curso',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './forrmulario-curso.component.html',
  styleUrls: ['./forrmulario-curso.component.css']
})
export class FormularioCursoComponent {

  constructor(private servicioCurso: CursoService, private router: Router) {}

  nombre: string = '';
  curso: string = '';
  materia: string = '';

  agregarCliente(formulario: any) {
    if (formulario.valid) {
      this.servicioCurso.guardarCliente(formulario.value).subscribe(() => {
        this.router.navigate(['/cursos']); 
      });
    }
  }

  
}
