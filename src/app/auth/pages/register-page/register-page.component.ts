import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-register-page',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register-page.component.html',
})
export class RegisterPageComponent {
  fb = inject(FormBuilder);
  AuthService = inject(AuthService);
  router = inject(Router);

  hasError = signal(false);
  errorMessage = signal('');
  isPosting = signal(false);

  registerForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    fullName: ['', [Validators.required, Validators.minLength(1)]],
    password: ['', [Validators.required, Validators.minLength(6), this.passwordValidator]],
    password2: ['', [Validators.required, Validators.minLength(6)]]
  }, {
    validators: [this.isFieldOneEqualFieldTwo('password', 'password2')]
  });

  passwordValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;

    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumber = /[0-9]/.test(value);

    const valid = hasUpperCase && hasLowerCase && hasNumber;
    return valid ? null : { invalidPassword: true };
  }

  isFieldOneEqualFieldTwo(field1: string, field2: string) {
    return (formGroup: AbstractControl) => {
      const field1value = formGroup.get(field1)?.value;
      const field2value = formGroup.get(field2)?.value;

      return field1value === field2value ? null : { passwordsNotEqual: true };
    }
  }

  onSubmit() {
    this.registerForm.markAllAsTouched();

    if (this.registerForm.invalid) {
      this.errorMessage.set('Por favor corrige los errores en el formulario');
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false);
      }, 3000);
      return;
    }

    const { email = '', fullName = '', password = '' } = this.registerForm.value;

    this.isPosting.set(true);
    this.hasError.set(false);

    this.AuthService.register(fullName!, email!, password!).subscribe({
      next: (isAuthenticated) => {
        this.isPosting.set(false);

        if (isAuthenticated) {
          this.router.navigateByUrl('/');
          return;
        }

        this.errorMessage.set('Error al registrar. Intenta nuevamente.');
        this.hasError.set(true);
        setTimeout(() => {
          this.hasError.set(false);
        }, 3000);
      },
      error: (error) => {
        this.isPosting.set(false);

        if (error.error?.message) {
          if (Array.isArray(error.error.message)) {
            this.errorMessage.set(error.error.message.join(', '));
          } else {
            this.errorMessage.set(error.error.message);
          }
        } else {
          this.errorMessage.set('Error al registrar usuario');
        }

        this.hasError.set(true);
        setTimeout(() => {
          this.hasError.set(false);
        }, 3000);
      }
    });
  }
}
