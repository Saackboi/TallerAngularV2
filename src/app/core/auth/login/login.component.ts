import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';
  success = false;

  constructor(private authService: AuthService, private router: Router) {}

  goToRegister(): void {
    this.router.navigate(['/register']);
  }

  onLogin(): void {
    this.error = '';
    this.success = false;
    this.loading = true;

    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          this.success = true;
          // Navegamos a la página de productos
          this.router.navigate(['/productos']);
        
          this.email = '';
          this.password = '';

        } else {
          this.error = response.message || 'Error al iniciar sesión';
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Error de conexión. Intenta de nuevo.';
      }
    });
  }
}
