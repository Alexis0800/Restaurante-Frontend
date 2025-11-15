import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterModule]
})
export class HeaderComponent {
  menuVisible = signal(false);
  userMenuVisible = signal(false);

  constructor(public authService: AuthService) {}

  toggleMenu() {
    this.menuVisible.update(v => !v);
  }

  toggleUserMenu() {
    this.userMenuVisible.update(v => !v);
  }

  logout() {
    this.userMenuVisible.set(false);
    this.authService.logout().subscribe({
      next: () => {
        console.log('Sesión cerrada exitosamente');
      },
      error: (error) => {
        console.error('Error al cerrar sesión:', error);
        // Aunque falle, el servicio ya habrá limpiado la sesión localmente
      }
    });
  }
}
