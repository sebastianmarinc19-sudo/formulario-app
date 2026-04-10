import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators, } from '@angular/forms';


function noFechaFutura(control: AbstractControl) {
  const hoy = new Date();
  const fechaIngresada = new Date(control.value);

  if (fechaIngresada > hoy) {
    return { fechaFutura: true }; // error
  }
  return null; // válido
}

@Component({
  selector: 'app-root',
  imports: [ ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
mensajeExito = false;

  protected readonly title = signal('formulario-app');

  private fb = inject(FormBuilder);

formulario = this.fb.group({
  concepto: ['', [Validators.required, Validators.minLength(5)]],
  monto: ['', [Validators.required, Validators.min(1), Validators.max(1000000)]],
  tipo: ['', [Validators.required]],
  fecha: ['', [Validators.required, noFechaFutura]],
  descripcion: ['', [Validators.maxLength(200)]]
});

guardar() {
  if (this.formulario.valid) {
    this.mensajeExito = true;
    this.formulario.reset();

    setTimeout(() => {
      this.mensajeExito = false; // oculta el mensaje después de 3 segundos
    }, 1000);

  } else {
    this.formulario.markAllAsTouched();
  }
}


}
