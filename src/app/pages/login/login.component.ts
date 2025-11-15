import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule]
})
export class LoginComponent {
  email = signal('carlos.admin@rest.com');
  password = signal('123456789');
  errorMessage = signal<string | null>(null);

  private returnUrl: string = '/dashboard';

  constructor(
    public authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Obtener la URL de retorno si existe
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
  }

  onLogin() {
    this.errorMessage.set(null);

    if (!this.email() || !this.password()) {
      this.errorMessage.set('Por favor, completa todos los campos');
      return;
    }

    this.authService.login({
      email: this.email(),
      password: this.password()
    }).subscribe({
      next: (response) => {
        if (response.success) {
          this.router.navigate([this.returnUrl]);
        }
      },
      error: (error) => {
        console.error('Error de login:', error);
        
        if (error.status === 401) {
          this.errorMessage.set('Email o contraseña incorrectos');
        } else if (error.status === 400) {
          this.errorMessage.set('Datos inválidos. Verifica tu email y contraseña');
        } else if (error.status === 0) {
          this.errorMessage.set('No se puede conectar con el servidor. Verifica que el backend esté ejecutándose en http://localhost:3000');
        } else {
          this.errorMessage.set('Error al iniciar sesión. Intenta nuevamente');
        }
      }
    });
  }
}
