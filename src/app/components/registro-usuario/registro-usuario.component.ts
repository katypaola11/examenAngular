import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

export interface Usuario {
  id?: number;
  nombre: string;
  profesion: string;
  fechaNacimiento: string;
  email: string;
  password: string;
}

@Component({
  selector: 'app-registro-usuario',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './registro-usuario.component.html',
  styleUrls: ['./registro-usuario.component.css']
})
export class RegistroUsuarioComponent {
  enviado: boolean = false;
  isLoading: boolean = false;

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private http = inject(HttpClient);


  private API_URL = 'http://localhost:3000/usuarios';

  registroForm: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    profesion: ['', [Validators.required, Validators.minLength(3)]],
    fechaNacimiento: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  registrar() {
    if (this.registroForm.valid) {
      this.isLoading = true;


      const usuario: Usuario = {
        nombre: this.registroForm.value.nombre,
        profesion: this.registroForm.value.profesion,
        fechaNacimiento: this.registroForm.value.fechaNacimiento,
        email: this.registroForm.value.email,
        password: this.registroForm.value.password
      };




      this.http.post<Usuario>(this.API_URL, usuario).subscribe({
        next: (response) => {
          console.log('Usuario registrado exitosamente:', response);
          this.enviado = true;
          this.isLoading = false;

          alert('¡Registro exitoso! Usuario guardado correctamente.');


          this.registroForm.reset();


          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 2000);
        },
        error: (error) => {
          console.error('Error al registrar usuario:', error);
          this.isLoading = false;

          let errorMessage = 'Error al registrar usuario. ';



          alert(errorMessage);
        }
      });
    } else {

      this.registroForm.markAllAsTouched();
      console.log('Formulario inválido');
    }
  }

}