import { Component, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export const TIPOS_APUNTE = ['Guía', 'Build', 'Truco para ganar monedas', 'Jefe / Slayer', 'Otro'];

@Component({
  selector: 'app-formulario-apunte',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-apunte.html',
})
export class FormularioApunte {
  readonly crear = output<{ titulo: string; tipo: string; texto: string }>();
  protected readonly tipos = TIPOS_APUNTE;
  protected enviado = false;

  // Formulario reactivo con validaciones.
  protected readonly form = new FormGroup({
    titulo: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    tipo: new FormControl(TIPOS_APUNTE[0], { nonNullable: true }),
    texto: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(300)],
    }),
  });

  protected enviar(): void {
    this.enviado = true;
    if (this.form.invalid) return;
    const v = this.form.getRawValue();
    this.crear.emit({ titulo: v.titulo.trim(), tipo: v.tipo, texto: v.texto.trim() });
    this.form.reset();
    this.enviado = false;
  }

  protected mostrarError(campo: 'titulo' | 'texto'): boolean {
    const c = this.form.controls[campo];
    return c.invalid && (c.touched || this.enviado);
  }
}
