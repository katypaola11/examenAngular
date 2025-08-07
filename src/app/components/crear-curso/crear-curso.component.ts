import { Component, OnInit } from '@angular/core';
import { CursoService } from '../../servicios/curso.service';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-crear-cursos',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './crear-curso.component.html',
  styleUrls: ['./crear-curso.component.css']
})
export class CrearCursoComponent implements OnInit {

  cursos: any[] = [];

  constructor(private servicioCurso: CursoService) {}

  ngOnInit(): void {
    this.cargarCursos();
  }

  cargarCursos(): void {
    this.servicioCurso.getClientes().subscribe({
      next: (data) => {
        this.cursos = Object.entries(data || {}).map(([id, curso]: [string, any]) => ({
          id,
          ...curso
        }));
      },
      error: (err) => {
        console.error("Error al cargar cursos", err);
      }
    });
  }

  eliminar(id: string): void {
    if (!confirm('¿Estás seguro de que deseas eliminar este curso?')) return;

    this.servicioCurso.eliminarCliente(id).subscribe({
      next: () => {
        this.cursos = this.cursos.filter(curso => curso.id !== id);
      },
      error: (err) => {
        console.error("Error al eliminar curso", err);
      }
    });
  }
}
