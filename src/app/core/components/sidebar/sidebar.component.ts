import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterModule]
})
export class SidebarComponent {
  isCollapsed = signal(false);

  menuItems: MenuItem[] = [
    { label: 'Dashboard', icon: 'pi-chart-line', route: '/dashboard' },
    { label: 'Menú', icon: 'pi-book', route: '/menu' },
    { label: 'Reservas', icon: 'pi-calendar', route: '/reservas', badge: 3 },
    { label: 'Pedidos', icon: 'pi-shopping-cart', route: '/pedidos', badge: 5 },
    { label: 'Clientes', icon: 'pi-users', route: '/clientes' },
    { label: 'Empleados', icon: 'pi-id-card', route: '/empleados' },
    { label: 'Inventario', icon: 'pi-box', route: '/inventario' },
    { label: 'Reportes', icon: 'pi-chart-bar', route: '/reportes' },
    { label: 'Configuración', icon: 'pi-cog', route: '/configuracion' },
  ];

  toggleSidebar() {
    this.isCollapsed.update(value => !value);
  }
}
