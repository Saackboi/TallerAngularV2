import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnDestroy } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { registerUser, registerSuccess, registerFailure } from '../state/auth.actions';
import { Actions, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RegisterComponent implements OnDestroy {
  form: FormGroup;
  private subs = new Subscription();
  loading = false;
  error = '';
  success = false;

  constructor(private fb: FormBuilder, private store: Store, private actions$: Actions, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      requireUsername: [false],
      username: ['']
    });

    // Validación condicional: si requireUsername === true, username es requerido
    const requireUsernameControl = this.form.get('requireUsername');
    const usernameControl = this.form.get('username');

    this.subs.add(
      requireUsernameControl!.valueChanges.subscribe((val) => {
        if (val) {
          usernameControl!.setValidators([Validators.required, Validators.minLength(3)]);
        } else {
          usernameControl!.clearValidators();
        }
        usernameControl!.updateValueAndValidity();
      })
    );

    // Escuchar resultados del registro (efecto)
    this.subs.add(
      this.actions$.pipe(ofType(registerSuccess)).subscribe(({ response }) => {
        this.loading = false;
        if (response?.success) {
          this.success = true;
          this.form.reset();
        } else {
          this.error = response?.message || 'Error al registrar';
        }
      })
    );

    this.subs.add(
      this.actions$.pipe(ofType(registerFailure)).subscribe(({ error }) => {
        this.loading = false;
        this.error = error?.error?.message || 'Error de conexión. Intenta de nuevo.';
      })
    );
  }

  get email() { return this.form.get('email'); }
  get password() { return this.form.get('password'); }
  

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Dispatch NgRx con el payload tal cual: this.form.value
    this.loading = true;
    this.error = '';
    this.success = false;

    this.store.dispatch(registerUser({ user: this.form.value }));
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
